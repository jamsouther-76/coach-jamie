[... earlier output omitted: 1627 lines, 100055 characters dropped from the start ...]

  async function startScanner() {
    $("scanner-status").textContent = "Starting camera…";
    if (!window.Html5Qrcode) {
      $("scanner-status").textContent = "Camera scanner could not load. Type the barcode number below.";
      return;
    }
    await stopScanner();
    var formats = window.Html5QrcodeSupportedFormats || {};
    var scanner = new Html5Qrcode("barcode-reader", {
      formatsToSupport: [formats.UPC_A, formats.UPC_E, formats.EAN_13, formats.EAN_8].filter(function (value) {
        return value != null;
      }),
      verbose: false
    });
    state.scanner = scanner;
    try {
      await scanner.start(
        { facingMode: "environment" },
        { fps: 8, qrbox: { width: 240, height: 120 } },
        function (decoded) {
          if (state.scannerBusy) return;
          handleBarcode(decoded);
        },
        function () {}
      );
      $("scanner-status").textContent = "Hold the barcode steady in the frame.";
    } catch (err) {
      await stopScanner();
      $("scanner-status").textContent = "Camera unavailable. Type the barcode number below.";
    }
  }

  async function openScanner() {
    $("scanner-modal").hidden = false;
    $("manual-barcode").value = "";
    await startScanner();
    $("manual-barcode").focus();
  }

  function fillCustomFoodFromProduct(product, code) {
    var nutriments = product.nutriments || {};
    var calories = nutrientValue(nutriments, "energy-kcal_serving", "energy-kcal_100g");
    var protein = nutrientValue(nutriments, "proteins_serving", "proteins_100g");
    var carbs = nutrientValue(nutriments, "carbohydrates_serving", "carbohydrates_100g");
    var fat = nutrientValue(nutriments, "fat_serving", "fat_100g");
    var fiber = nutrientValue(nutriments, "fiber_serving", "fiber_100g");
    var perServing = [calories, protein, carbs, fat, fiber].some(function (item) {
      return item.per === "serving";
    });
    var name = product.product_name || "Scanned food";
    if (product.brands) name += " (" + product.brands + ")";
    $("custom-meal").value = $("quick-meal").value || "snack";
    $("custom-name").value = name.slice(0, 120);
    $("custom-serving").value = perServing ? product.serving_size || "1 serving" : "100 g";
    $("custom-cal").value = round1(calories.value);
    $("custom-protein").value = round1(protein.value);
    $("custom-carbs").value = round1(carbs.value);
    $("custom-fat").value = round1(fat.value);
    $("custom-fiber").value = round1(fiber.value);
    var basis = perServing ? "per serving" : "per 100g";
    $("custom-notes").value = "Barcode " + code + " · values " + basis + ". Adjust servings if needed.";
    setBarcodeNote("Filled from barcode " + code + ". Values are " + basis + ". Adjust servings, then tap Add to today’s log.", true);
  }

  async function lookupBarcode(rawCode) {
    var code = String(rawCode || "").replace(/\s+/g, "");
    if (!code) throw new Error("Enter a barcode number first.");
    var res = await fetch(
      "https://world.openfoodfacts.org/api/v2/product/" +
        encodeURIComponent(code) +
        ".json?fields=product_name,brands,serving_size,nutriments"
    );
    if (!res.ok) throw new Error("Could not reach the food database. Please try again.");
    var data = await res.json();
    if (!data || data.status !== 1 || !data.product) {
      $("custom-name").value = "";
      $("custom-serving").value = "";
      $("custom-cal").value = "";
      $("custom-protein").value = "";
      $("custom-carbs").value = "";
      $("custom-fat").value = "";
      $("custom-fiber").value = "0";
      $("custom-notes").value = "Barcode " + code;
      setBarcodeNote("Product not found in database — you can type the label numbers below", true);
      banner("Product not found in database — you can type the label numbers below", "info");
      $("custom-food-panel").scrollIntoView({ behavior: "smooth", block: "start" });
      $("custom-name").focus({ preventScroll: true });
      return;
    }
    fillCustomFoodFromProduct(data.product, code);
    banner("Barcode found. Check the serving values, then add the food.", "ok");
    $("custom-food-panel").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function handleBarcode(code) {
    if (state.scannerBusy) return;
    state.scannerBusy = true;
    try {
      await closeScanner();
      await lookupBarcode(code);
    } catch (err) {
      banner(friendlyError(err), "error");
    } finally {
      state.scannerBusy = false;
    }
  }

  // Daily water tracker
  var waterState = { user: null, date: null, glasses: 0, loaded: false, busy: false, error: "", seq: 0 };

  function dayLabel(iso) {
    if (iso === todayISO()) return "today";
    var p = iso.split("-").map(Number);
    return new Date(p[0], p[1] - 1, p[2]).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }

  function renderWater() {
    var ready = waterState.loaded && state.user && waterState.user === state.user.id && waterState.date === state.selectedDate;
    var n = ready ? waterState.glasses : 0;
    $("water-date").textContent = "Water for " + dayLabel(state.selectedDate) + " · 1 glass = 8 oz";
    $("water-count").textContent = ready ? n + " of 8 glasses" : (waterState.error ? "Water unavailable" : "Loading water…");
    $("water-ounces").textContent = ready ? (n * 8) + " oz logged · Goal: at least 64 oz" : "";
    var glasses = "";
    for (var i = 0; i < 8; i++) glasses += '<span class="' + (i < n ? "is-full" : "") + '"></span>';
    $("water-glasses").innerHTML = glasses;
    var future = state.selectedDate > todayISO();
    $("water-add").disabled = !ready || waterState.busy || future || n >= 100;
    $("water-remove").disabled = !ready || waterState.busy || future || n <= 0;
    $("water-retry").hidden = !waterState.error || !!ready;

    var message;
    if (waterState.error) message = waterState.error;
    else if (!ready) message = "";
    else if (future) message = "You can add water on this day when it arrives.";
    else if (n >= 8) message = "You reached your water goal. Great job taking care of yourself!";
    else {
      var left = 8 - n;
      message = "You're doing great. " + left + (left === 1 ? " more glass" : " more glasses") + " to reach your water goal. Keep some water nearby!";
      if (state.selectedDate !== todayISO()) message = left + (left === 1 ? " more glass" : " more glasses") + " would bring this day to your water goal.";
    }
    $("water-message").textContent = message;
  }

  async function loadWater(force) {
    if (!state.user) return;
    var uid = state.user.id;
    var day = state.selectedDate;
    var same = waterState.user === uid && waterState.date === day;
    if (same && !force) return;
    var seq = ++waterState.seq;
    Object.assign(waterState, { user: uid, date: day, glasses: 0, loaded: false, busy: false, error: "" });
    renderWater();
    try {
      var res = await sb.from("water_logs").select("glasses").eq("user_id", uid).eq("log_date", day).maybeSingle();
      if (res.error) throw res.error;
      if (seq !== waterState.seq) return;
      waterState.glasses = res.data ? num(res.data.glasses, 0) : 0;
      waterState.loaded = true;
    } catch (err) {
      if (seq !== waterState.seq) return;
      waterState.error = "Couldn't load your water log. Please try again.";
    }
    renderWater();
  }

  async function changeWater(delta) {
    if (!state.user || !waterState.loaded || waterState.busy || waterState.user !== state.user.id || waterState.date !== state.selectedDate) return;
    if (state.selectedDate > todayISO()) return;
    var seq = waterState.seq;
    var day = waterState.date;
    waterState.busy = true;
    waterState.error = "";
    renderWater();
    try {
      var res = await sb.rpc("change_tracker_water", { p_log_date: day, p_delta: delta });
      if (res.error) throw res.error;
      if (seq !== waterState.seq) return;
      waterState.glasses = num(res.data, waterState.glasses);
    } catch (err) {
      if (seq !== waterState.seq) return;
      waterState.error = "Couldn't confirm that water change. Your log is being refreshed.";
      var failed = await sb.from("water_logs").select("glasses").eq("user_id", waterState.user).eq("log_date", day).maybeSingle().then(function (r) { return r; }, function () { return { error: true }; });
      if (seq !== waterState.seq) return;
      if (failed.error) {
        waterState.loaded = false;
        waterState.error = "Couldn't confirm that water change. Reload your water log before trying again.";
      } else {
        waterState.glasses = failed.data ? num(failed.data.glasses, 0) : 0;
        waterState.error = "Couldn't confirm that water change. Your current water log is shown.";
      }
    }
    if (seq !== waterState.seq) return;
    waterState.busy = false;
    renderWater();
  }

  var coachWaterSeq = 0;
  async function loadCoachWater() {
    if (!state.selectedClient) return;
    var seq = ++coachWaterSeq;
    var uid = state.selectedClient.user_id;
    var day = state.coachDate;
    $("coach-water").textContent = "Water: loading…";
    try {
      var res = await sb.from("water_logs").select("glasses").eq("user_id", uid).eq("log_date", day).maybeSingle();
      if (res.error) throw res.error;
      if (seq !== coachWaterSeq) return;
      var n = res.data ? num(res.data.glasses, 0) : 0;
      $("coach-water").innerHTML = "<strong>Water: " + n + " of 8 glasses</strong> · " + (n * 8) + " oz";
    } catch (err) {
      if (seq === coachWaterSeq) $("coach-water").textContent = "Water log couldn't be loaded.";
    }
  }

  // Maintenance estimates: Mifflin-St Jeor resting energy × activity factor.
  var selectedNeedsPlan = null;
  var needsPlanUser = null;

  function latestScanWeight() {
    var scan = (state.scans || []).find(function (row) {
      return row.weight_lbs != null && Number(row.weight_lbs) > 0;
    });
    return scan ? Number(scan.weight_lbs) : null;
  }

  function fmtCal(n) {
    return Math.round(n).toLocaleString("en-US");
  }

  function energyFor(profile, weight) {
    var kg = weight * 0.45359237;
    var cm = Number(profile.height_in) * 2.54;
    var bmr = 10 * kg + 6.25 * cm - 5 * Number(profile.age) + (profile.sex === "male" ? 5 : -161);
    return Math.round(bmr * Number(profile.activity_factor));
  }

  function needsMacros(calories, weight) {
    var protein = Math.round(weight * 0.9);
    var fat = Math.round((calories * 0.275) / 9);
    var remaining = calories - protein * 4 - fat * 9;
    return {
      cal: calories,
      p: protein,
      c: Math.max(0, Math.round(remaining / 4)),
      f: fat,
      tight: remaining < 0
    };
  }

  function calculateNeeds(profile) {
    if (!profile || !profile.sex || !profile.age || !profile.height_in || !profile.current_weight_lbs || !profile.activity_factor) return null;
    var current = Number(profile.current_weight_lbs);
    var goal = profile.goal_weight_lbs ? Number(profile.goal_weight_lbs) : null;
    var basis = goal || current;
    var maintain = energyFor(profile, current);
    var floor = profile.sex === "male" ? 1500 : 1200;
    var suggestedLoss = Math.max(floor, maintain - 500);
    var deficit = Math.max(0, maintain - suggestedLoss);
    var rate = deficit / 500;
    var plans = {
      maintain: { title: "Maintain", macros: needsMacros(maintain, basis) },
      lose: { title: "Lose weight", macros: needsMacros(suggestedLoss, basis) }
    };
    if (goal) plans.goal = { title: "Maintain at goal weight", macros: needsMacros(energyFor(profile, goal), basis) };
    return { current: current, goal: goal, basis: basis, maintain: maintain, floor: floor, loss: suggestedLoss, rate: rate, plans: plans };
  }

  function fillNeedsForm() {
    var p = state.profile;
    if (!p) return;
    $("needs-sex").value = p.sex || "";
    $("needs-age").value = p.age || "";
    $("needs-height").value = p.height_in || "";
    $("needs-weight").value = p.current_weight_lbs || latestScanWeight() || "";
    $("needs-goal").value = p.goal_weight_lbs || "";
    $("needs-activity").value = p.activity_factor ? String(Number(p.activity_factor)) : "";
    var open = !calculateNeeds(p);
    $("needs-details").open = open;
    updateScanWeightHint();
  }

  function updateScanWeightHint() {
    var w = latestScanWeight();
    var show = w != null && state.profile && Number(state.profile.current_weight_lbs || 0) !== w;
    $("needs-scan-hint").hidden = !show;
    if (show) $("needs-use-scan").textContent = "Use latest check-in weight (" + round1(w) + " lb)";
  }

  function macroDetails(plan, basis) {
    var m = plan.macros;
    return '<div class="needs-card"><h4>' + escapeHtml(plan.title) + '</h4>' +
      '<div class="needs-calories">' + fmtCal(m.cal) + ' <span>calories/day</span></div>' +
      '<div class="food-macros"><span>Protein <b>' + m.p + 'g</b></span><span>Carbs <b>' + m.c + 'g</b></span><span>Fat <b>' + m.f + 'g</b></span></div>' +
      (m.tight ? '<p class="help-text">Protein and fat use up these calories at the suggested amounts. Check with Coach Jamie before using this macro split.</p>' : "") +
      "</div>";
  }

  function renderNeeds() {
    if (!$("needs-results")) return;
    var p = state.profile;
    var result = calculateNeeds(p);
    if (!result) {
      $("needs-results").innerHTML = '<p class="help-text">Add your details and save to see your daily calories, macros, and a simple explanation.</p>';
      return;
    }
    var losingGoal = result.goal && result.goal < result.current;
    var owner = state.user ? state.user.id : null;
    if (needsPlanUser !== owner) {
      selectedNeedsPlan = null;
      needsPlanUser = owner;
    }
    if (!selectedNeedsPlan || !result.plans[selectedNeedsPlan]) selectedNeedsPlan = losingGoal ? "lose" : "maintain";

    var timeline;
    if (!result.goal) {
      timeline = "Add an optional goal weight to see about how many weeks it could take.";
    } else if (result.goal === result.current) {
      timeline = "You're already at your goal weight. Focus on maintaining it.";
    } else if (result.goal > result.current) {
      timeline = "Your goal is " + round1(result.goal - result.current) + " lb above your current weight. Check with Coach Jamie about a plan to gain.";
    } else if (result.rate <= 0) {
      timeline = "Your maintenance estimate is already near or below the suggested minimum. Check with Coach Jamie before cutting calories.";
    } else {
      var diff = round1(result.current - result.goal);
      var weeks = diff / result.rate;
      var time = weeks < 1 ? "less than 1 week" : "about " + round1(weeks) + (round1(weeks) === 1 ? " week" : " weeks");
      timeline = "<strong>Estimated time to your goal: " + time + ".</strong> " + diff + " lb to lose ÷ " +
        (result.rate === 1 ? "1" : round1(result.rate)) + " lb per week.";
      if (result.rate < 1 && Math.abs(result.rate - round1(result.rate)) > 0.001) {
        timeline = "<strong>Estimated time to your goal: " + time + ".</strong> " + diff + " lb to lose ÷ " +
          result.rate.toFixed(2) + " lb per week.";
      }
    }

    var cards = macroDetails(result.plans.maintain, result.basis);
    if (result.rate > 0) cards += macroDetails(result.plans.lose, result.basis);
    else cards += '<div class="needs-card"><h4>Lose weight</h4><p>A lower calorie target would go below the suggested minimum of ' + fmtCal(result.floor) + ' calories. Talk with Coach Jamie about a safe plan.</p></div>';
    if (result.plans.goal) cards += macroDetails(result.plans.goal, result.basis);

    var floorNote = "";
    if (result.rate > 0 && result.rate < 1) {
      floorNote = '<p class="help-text">Your weight-loss target stops at ' + fmtCal(result.floor) +
        ' calories to keep you from going too low. That may mean losing closer to ' + result.rate.toFixed(2) + ' lb per week.</p>';
    }

    var choices = Object.keys(result.plans).filter(function (key) {
      return key !== "lose" || result.rate > 0;
    }).map(function (key) {
      return '<option value="' + key + '"' + (selectedNeedsPlan === key ? " selected" : "") + ">" + escapeHtml(result.plans[key].title) + "</option>";
    }).join("");

    $("needs-results").innerHTML =
      '<div class="needs-explainer"><h3>Understanding your numbers</h3><ul>' +
      "<li>Your body burns about <strong>" + fmtCal(result.maintain) + " calories</strong> a day to stay at your current weight.</li>" +
      "<li>Eating about 500 fewer a day = about 1 lb lost per week.</li>" +
      "<li>" + timeline + "</li>" +
      "<li>Recheck every 10 lbs because your needs drop as you lose.</li>" +
      "<li>Don't go below 1,200 (women) / 1,500 (men).</li>" +
      "<li>Protein helps keep muscle while you lose fat.</li>" +
      "</ul></div>" +
      '<div class="needs-grid">' + cards + "</div>" + floorNote +
      "<p class=\"help-text\">Macros are a starting point: about " + Math.round(result.basis * 0.8) + "–" + Math.round(result.basis) +
      "g protein a day, based on " + (result.goal ? "your goal weight" : "your current weight") +
      ". Fat is about 25–30% of calories, and carbs make up the rest. The cards use the middle of those ranges.</p>" +
      '<div class="needs-progress"><h3>Compare your food log</h3>' +
      '<div class="field"><label for="needs-plan">Plan</label><select id="needs-plan">' + choices + "</select></div>" +
      '<div id="needs-progress-bars"></div></div>';
    $("needs-plan").addEventListener("change", function () {
      selectedNeedsPlan = this.value;
      renderNeedsProgress();
    });
    renderNeedsProgress();
  }

  function renderNeedsProgress() {
    var box = $("needs-progress-bars");
    if (!box) return;
    var result = calculateNeeds(state.profile);
    if (!result || !selectedNeedsPlan || !result.plans[selectedNeedsPlan]) {
      box.innerHTML = "";
      return;
    }
    var m = result.plans[selectedNeedsPlan].macros;
    var t = totalsFor(state.foods);
    box.innerHTML = '<p class="help-text">What you logged ' + (state.selectedDate === todayISO() ? "today" : "on " + escapeHtml(dayLabel(state.selectedDate))) + "</p>" +
      [
        ["Calories", t.cal, m.cal, ""],
        ["Protein", t.p, m.p, "g"],
        ["Carbs", t.c, m.c, "g"],
        ["Fat", t.f, m.f, "g"]
      ].map(function (row) {
        var used = row[1], target = row[2];
        var pct = target > 0 ? Math.min(100, used / target * 100) : (used > 0 ? 100 : 0);
        var diff = round1(target - used);
        return '<div class="needs-bar-row"><div class="needs-bar-label"><strong>' + row[0] + "</strong><span>" +
          (row[0] === "Calories" ? fmtCal(used) : round1(used)) + row[3] + " / " +
          (row[0] === "Calories" ? fmtCal(target) : target) + row[3] + "</span></div>" +
          '<div class="bar needs-bar' + (used > target ? " is-over" : "") + '" role="progressbar" aria-label="' + row[0] +
          '" aria-valuemin="0" aria-valuemax="' + Math.max(target, 1) + '" aria-valuenow="' + Math.min(Math.max(0, used), Math.max(target, 1)) +
          '"><span style="width:' + pct + '%"></span></div>' +
          '<div class="needs-bar-note">' + (diff >= 0 ? (row[0] === "Calories" ? fmtCal(diff) : diff) + row[3] + " remaining" :
            (row[0] === "Calories" ? fmtCal(-diff) : -diff) + row[3] + " over") + "</div></div>";
      }).join("");
  }

  async function saveNeeds(event) {
    event.preventDefault();
    if (!state.user) return;
    var status = $("needs-status");
    var button = $("needs-save");
    var uid = state.user.id;
    var payload = {
      sex: $("needs-sex").value,
      age: Number($("needs-age").value),
      height_in: Number($("needs-height").value),
      current_weight_lbs: Number($("needs-weight").value),
      activity_factor: Number($("needs-activity").value),
      goal_weight_lbs: $("needs-goal").value === "" ? null : Number($("needs-goal").value),
      updated_at: new Date().toISOString()
    };
    button.disabled = true;
    status.textContent = "Saving…";
    try {
      var res = await sb.from("tracker_profiles").update(payload).eq("user_id", uid).select("*").single();
      if (res.error) throw res.error;
      if (!state.user || state.user.id !== uid) return;
      state.profile = res.data;
      $("profile-height").value = state.profile.height_in || "";
      $("profile-sex").value = state.profile.sex || "";
      selectedNeedsPlan = null;
      fillNeedsForm();
      renderNeeds();
      status.textContent = "Your details are saved.";
    } catch (err) {
      status.textContent = "Couldn't save your details. " + friendlyError(err);
    } finally {
      button.disabled = false;
    }
  }

  function bindWaterAndNeeds() {
    $("water-add").addEventListener("click", function () { changeWater(1); });
    $("water-remove").addEventListener("click", function () { changeWater(-1); });
    $("water-retry").addEventListener("click", function () { loadWater(true); });
    $("needs-form").addEventListener("submit", saveNeeds);
    $("needs-use-scan").addEventListener("click", function () {
      var w = latestScanWeight();
      if (w != null) {
        $("needs-weight").value = w;
        $("needs-status").textContent = "Tap Save my details to update your estimates.";
      }
    });
    $("food-categories").addEventListener("click", function (event) {
      var btn = event.target.closest("[data-food-category]");
      if (!btn) return;
      foodCategory = btn.getAttribute("data-food-category");
      foodRestaurant = "";
      $("food-library").scrollTop = 0;
      renderLibrary(true);
      var active = $("food-categories").querySelector('[aria-pressed="true"]');
      if (active) active.focus({ preventScroll: true });
    });
    $("food-restaurant").addEventListener("change", function () {
      foodRestaurant = this.value;
      renderLibrary(true);
    });
  }

  function clearPersonalTracking() {
    waterState.seq++;
    Object.assign(waterState, { user: null, date: null, glasses: 0, loaded: false, busy: false, error: "" });
    coachWaterSeq++;
    selectedNeedsPlan = null;
    needsPlanUser = null;
    $("needs-form").reset();
    $("needs-results").innerHTML = "";
    $("needs-status").textContent = "";
    $("coach-water").textContent = "";
    renderWater();
    $("water-count").textContent = "";
    $("water-message").textContent = "";
  }

  function bind() {
    bindWaterAndNeeds();
    $("tab-signin").addEventListener("click", function () {
      setAuthMode("signin");
    });
    $("tab-signup").addEventListener("click", function () {
      setAuthMode("signup");
    });
    $("forgot-btn").addEventListener("click", function () {
      setAuthMode("forgot");
    });

    $("auth-form").addEventListener("submit", async function (event) {
      event.preventDefault();
      banner("");
      var email = $("email").value.trim();
      var password = $("password").value;
      var fullName = $("full-name").value.trim();
      try {
        if (state.mode === "forgot") {
          var reset = await sb.auth.resetPasswordForEmail(email, { redirectTo: redirectUrl() });
          if (reset.error) throw reset.error;
          banner("If that email has an account, a reset link is on the way.", "ok");
          return;
        }
        if (state.mode === "signup") {
          if (!fullName) throw new Error("Please enter your full name.");
          var signed = await sb.auth.signUp({
            email: email,
            password: password,
            options: {
              data: { full_name: fullName },
              emailRedirectTo: redirectUrl()
            }
          });
          if (signed.error) throw signed.error;
          if (!signed.data.session) {
            banner("Check your email to confirm your account, then sign in here.", "info");
            setAuthMode("signin");
            return;
          }
          await afterAuth(signed.data.session, fullName);
          banner("Welcome. Your tracker is ready.", "ok");
          return;
        }
        var login = await sb.auth.signInWithPassword({ email: email, password: password });
        if (login.error) throw login.error;
        await afterAuth(login.data.session);
        banner("You are signed in. Let’s log the next faithful step.", "ok");
      } catch (err) {
        banner(friendlyError(err), "error");
      }
    });

    $("recovery-form").addEventListener("submit", async function (event) {
      event.preventDefault();
      try {
        var res = await sb.auth.updateUser({ password: $("new-password").value });
        if (res.error) throw res.error;
        state.recovery = false;
        banner("Password updated. You are signed in.", "ok");
        var session = await sb.auth.getSession();
        await handleSession(session.data.session);
      } catch (err) {
        banner(friendlyError(err), "error");
      }
    });

    $("sign-out-btn").addEventListener("click", async function () {
      await closeScanner();
      await sb.auth.signOut();
      state.user = null;
      state.profile = null;
      showAuth();
      banner("You are signed out.", "ok");
    });

    $("tab-food").addEventListener("click", function () {
      selectTab("food");
    });
    $("tab-scan").addEventListener("click", function () {
      selectTab("scan");
    });
    $("tab-coach").addEventListener("click", function () {
      selectTab("coach");
    });

    $("log-date").addEventListener("change", async function () {
      state.selectedDate = $("log-date").value || todayISO();
      try {
        await loadFoods();
      } catch (err) {
        banner(friendlyError(err), "error");
      }
    });
    $("prev-day").addEventListener("click", async function () {
      state.selectedDate = shiftDate(state.selectedDate, -1);
      $("log-date").value = state.selectedDate;
      await loadFoods();
    });
    $("next-day").addEventListener("click", async function () {
      state.selectedDate = shiftDate(state.selectedDate, 1);
      $("log-date").value = state.selectedDate;
      await loadFoods();
    });
    $("today-btn").addEventListener("click", async function () {
      state.selectedDate = todayISO();
      $("log-date").value = state.selectedDate;
      await loadFoods();
    });

    var coachGoToSaving = false;
    $("coach-goto-mult").addEventListener("click", function (event) {
      var btn = event.target.closest("[data-goto-mult]");
      if (!btn) return;
      Array.prototype.forEach.call($("coach-goto-mult").querySelectorAll("[data-goto-mult]"), function (el) {
        el.setAttribute("aria-pressed", el === btn ? "true" : "false");
      });
    });
    $("coach-goto-list").addEventListener("click", async function (event) {
      var btn = event.target.closest("[data-goto-index]");
      if (!btn || coachGoToSaving) return;
      var food = COACH_GOTO_FOODS[Number(btn.getAttribute("data-goto-index"))];
      if (!food) return;
      var buttons = $("coach-goto-list").querySelectorAll("[data-goto-index]");
      coachGoToSaving = true;
      Array.prototype.forEach.call(buttons, function (el) { el.disabled = true; });
      try {
        var selected = $("coach-goto-mult").querySelector('[aria-pressed="true"]');
        var mult = selected ? num(selected.getAttribute("data-goto-mult"), 1) : 1;
        var scaled = scaledFood(food, mult);
        scaled.meal_type = $("coach-goto-meal").value;
        scaled.notes = food.notes || "";
        scaled.log_date = todayISO();
        await insertFood(scaled);
        $("coach-goto-status").textContent = "Added " + food.name + " to today’s log.";
      } catch (err) {
        $("coach-goto-status").textContent = friendlyError(err);
        banner(friendlyError(err), "error");
      } finally {
        coachGoToSaving = false;
        Array.prototype.forEach.call(buttons, function (el) { el.disabled = false; });
      }
    });

    $("food-search").addEventListener("input", function () { renderLibrary(true); });
    $("food-library").addEventListener("click", function (event) {
      var btn = event.target.closest("[data-food-index]");
      if (!btn) return;
      state.selectedFood = FOODS[Number(btn.getAttribute("data-food-index"))];
      renderLibrary();
      var chosen = $("food-library").querySelector('[data-food-index="' + FOODS.indexOf(state.selectedFood) + '"]');
      if (chosen) chosen.focus({ preventScroll: true });
    });
    $("mult-row").addEventListener("click", function (event) {
      var btn = event.target.closest("[data-mult]");
      if (!btn) return;
      state.multiplier = num(btn.getAttribute("data-mult"), 1);
      $("custom-mult").value = state.multiplier;
      renderSelectedFood();
      Array.prototype.forEach.call($("mult-row").querySelectorAll(".mult-btn"), function (el) {
        el.setAttribute("aria-pressed", el === btn ? "true" : "false");
      });
    });
    $("custom-mult").addEventListener("input", function () {
      state.multiplier = currentMultiplier();
      renderSelectedFood();
    });

    $("quick-log-btn").addEventListener("click", async function () {
      try {
        if (!state.selectedFood) throw new Error("Choose a food from the list first.");
        var scaled = scaledFood(state.selectedFood, currentMultiplier());
        scaled.meal_type = $("quick-meal").value;
        await insertFood(scaled);
      } catch (err) {
        banner(friendlyError(err), "error");
      }
    });
    $("scan-barcode-btn").addEventListener("click", function () {
      openScanner();
    });
    $("scanner-close").addEventListener("click", function () {
      closeScanner();
    });
    $("scanner-modal").addEventListener("click", function (event) {
      if (event.target === $("scanner-modal")) closeScanner();
    });
    $("manual-barcode-form").addEventListener("submit", async function (event) {
      event.preventDefault();
      try {
        await handleBarcode($("manual-barcode").value);
      } catch (err) {
        banner(friendlyError(err), "error");
      }
    });

    $("prefill-btn").addEventListener("click", function () {
      if (!state.selectedFood) {
        banner("Choose a food from the list first.", "error");
        return;
      }
      var scaled = scaledFood(state.selectedFood, currentMultiplier());
      $("custom-meal").value = $("quick-meal").value;
      $("custom-name").value = scaled.food_name;
      $("custom-serving").value = scaled.serving_size;
      $("custom-cal").value = scaled.calories;
      $("custom-protein").value = scaled.protein_g;
      $("custom-carbs").value = scaled.carbs_g;
      $("custom-fat").value = scaled.fat_g;
      $("custom-fiber").value = scaled.fiber_g;
      banner("Custom form is filled. Adjust anything you need, then add it.", "info");
    });

    $("custom-food-form").addEventListener("submit", async function (event) {
      event.preventDefault();
      try {
        await insertFood({
          meal_type: $("custom-meal").value,
          food_name: $("custom-name").value.trim(),
          serving_size: $("custom-serving").value.trim(),
          calories: num($("custom-cal").value, 0),
          protein_g: num($("custom-protein").value, 0),
          carbs_g: num($("custom-carbs").value, 0),
          fat_g: num($("custom-fat").value, 0),
          fiber_g: num($("custom-fiber").value, 0),
          notes: $("custom-notes").value.trim()
        });
        event.target.reset();
        $("custom-fiber").value = 0;
      } catch (err) {
        banner(friendlyError(err), "error");
      }
    });

    $("daily-log").addEventListener("click", async function (event) {
      var btn = event.target.closest("[data-delete-food]");
      if (!btn) return;
      try {
        var res = await sb.from("food_logs").delete().eq("id", btn.getAttribute("data-delete-food"));
        if (res.error) throw res.error;
        await loadFoods();
        banner("Food removed from the log.", "ok");
      } catch (err) {
        banner(friendlyError(err), "error");
      }
    });

    $("goals-form").addEventListener("submit", async function (event) {
      event.preventDefault();
      try {
        var payload = {
          daily_calories: num($("goal-cal").value, 1800),
          daily_protein_g: num($("goal-protein").value, 130),
          daily_carbs_g: num($("goal-carbs").value, 175),
          daily_fat_g: num($("goal-fat").value, 60),
          height_in: $("profile-height").value === "" ? null : num($("profile-height").value, null),
          sex: $("profile-sex").value || null,
          updated_at: new Date().toISOString()
        };
        var res = await sb.from("tracker_profiles").update(payload).eq("user_id", state.user.id);
        if (res.error) throw res.error;
        await loadProfile();
        renderMacros();
        banner("Your daily targets are saved.", "ok");
      } catch (err) {
        banner(friendlyError(err), "error");
      }
    });

    $("calc-form").addEventListener("submit", function (event) {
      event.preventDefault();
      var weight = num($("calc-weight").value, 0);
      var age = num($("calc-age").value, 0);
      var height = num($("profile-height").value, 0);
      var sex = $("profile-sex").value;
      if (!weight || !age || !height || !sex) {
        banner("Add weight, age, height, and sex to use the calculator.", "error");
        return;
      }
      var kg = weight / 2.20462;
      var cm = height * 2.54;
      var bmr = sex === "male" ? 10 * kg + 6.25 * cm - 5 * age + 5 : 10 * kg + 6.25 * cm - 5 * age - 161;
      var tdee = bmr * num($("calc-activity").value, 1.45);
      var goal = $("calc-goal").value;
      if (goal === "lose") tdee -= 300;
      if (goal === "gain") tdee += 200;
      var calories = Math.max(1200, Math.round(tdee / 10) * 10);
      var protein = Math.round(weight * (goal === "gain" ? 0.9 : 0.8));
      var fat = Math.round((calories * 0.28) / 9);
      var carbs = Math.max(0, Math.round((calories - protein * 4 - fat * 9) / 4));
      $("goal-cal").value = Math.min(8000, Math.max(800, calories));
      $("goal-protein").value = Math.min(500, Math.max(20, protein));
      $("goal-fat").value = Math.min(300, Math.max(10, fat));
      $("goal-carbs").value = Math.min(800, carbs);
      banner("Calculator filled your targets. Save them if they look right.", "info");
    });

    $("scan-weight").addEventListener("input", function () {
      var height = num($("profile-height").value || (state.profile && state.profile.height_in), 0);
      var bmi = bmiFrom(num($("scan-weight").value, 0), height);
      if (bmi) $("scan-bmi").value = bmi;
    });
    $("navy-btn").addEventListener("click", function () {
      try {
        navyEstimate();
      } catch (err) {
        banner(friendlyError(err), "error");
      }
    });
    $("use-methree-btn").addEventListener("click", function () {
      $("scan-source").value = "methreesixty";
      $("scan-form").scrollIntoView({ behavior: "smooth", block: "start" });
      banner("MeThreeSixty 3D Scan is selected. Enter the numbers from the app, then save.", "info");
    });

    function bindPhotoInputs(kind) {
      var ids = photoIds(kind);
      ["front", "side"].forEach(function (pose) {
        $(ids[pose + "Input"]).addEventListener("change", async function (event) {
          try {
            await setPhotoFromInput(kind, pose, event.target.files && event.target.files[0]);
          } catch (err) {
            clearPhoto(kind, pose);
            banner(friendlyError(err), "error");
          }
        });
        $(ids[pose + "Clear"]).addEventListener("click", function () {
          clearPhoto(kind, pose);
        });
      });
    }
    bindPhotoInputs("client");
    bindPhotoInputs("coach");

    function bindCompare(compareId, kind, reload) {
      $(compareId).addEventListener("change", async function (event) {
        var before = event.target.closest("[data-compare-before]");
        var after = event.target.closest("[data-compare-after]");
        if (!before && !after) return;
        if (before) state.compareView[kind].beforeId = before.value;
        if (after) state.compareView[kind].afterId = after.value;
        await reload();
      });
      $(compareId).addEventListener("click", async function (event) {
        var btn = event.target.closest("[data-compare-pose]");
        if (!btn) return;
        state.compareView[kind].pose = btn.getAttribute("data-compare-pose");
        await reload();
      });
    }
    bindCompare("scan-compare", "client", refreshScans);
    bindCompare("coach-scan-compare", "coach", async function () {
      if (!state.selectedClient) return;
      var scans = await loadScans(state.selectedClient.user_id);
      await renderScanSummary(scans, "coach-scan-stats", "coach-scan-chart", "coach-scan-history", false, "coach-scan-compare", "coach");
    });
    $("scan-form").addEventListener("submit", async function (event) {
      event.preventDefault();
      var uploaded = [];
      try {
        var payload = scanPayloadFrom("scan-", state.user.id);
        uploaded = await attachPhotosToPayload(payload, state.user.id, "client");
        var res = await sb.from("body_scans").insert(payload);
        if (res.error) throw res.error;
        event.target.reset();
        $("scan-date").value = todayISO();
        $("scan-source").value = "etekcity";
        clearPhotoSet("client");
        await refreshScans();
        banner("Check-in saved.", "ok");
      } catch (err) {
        if (uploaded.length) await sb.storage.from(PHOTO_BUCKET).remove(uploaded);
        banner(friendlyError(err), "error");
      }
    });
    $("scan-history").addEventListener("click", async function (event) {
      var btn = event.target.closest("[data-delete-scan]");
      if (!btn) return;
      try {
        var scanId = btn.getAttribute("data-delete-scan");
        var existing = state.scans.find(function (scan) {
          return scan.id === scanId;
        });
        var res = await sb.from("body_scans").delete().eq("id", scanId);
        if (res.error) throw res.error;
        var paths = [];
        if (existing && existing.front_photo_path) paths.push(existing.front_photo_path);
        if (existing && existing.side_photo_path) paths.push(existing.side_photo_path);
        if (paths.length) await sb.storage.from(PHOTO_BUCKET).remove(paths);
        await refreshScans();
        banner("Check-in deleted.", "ok");
      } catch (err) {
        banner(friendlyError(err), "error");
      }
    });

    $("client-search").addEventListener("input", renderClients);
    $("client-list").addEventListener("click", async function (event) {
      var btn = event.target.closest("[data-client-id]");
      if (!btn) return;
      try {
        await openClient(btn.getAttribute("data-client-id"));
      } catch (err) {
        banner(friendlyError(err), "error");
      }
    });
    $("coach-goals-form").addEventListener("submit", async function (event) {
      event.preventDefault();
      if (!state.selectedClient) return;
      try {
        var res = await sb
          .from("tracker_profiles")
          .update({
            daily_calories: num($("coach-cal").value, 1800),
            daily_protein_g: num($("coach-protein").value, 130),
            daily_carbs_g: num($("coach-carbs").value, 175),
            daily_fat_g: num($("coach-fat").value, 60),
            goal_note: $("coach-goal-note").value.trim(),
            updated_at: new Date().toISOString()
          })
          .eq("user_id", state.selectedClient.user_id);
        if (res.error) throw res.error;
        await loadClients();
        await openClient(state.selectedClient.user_id);
        banner("Client targets saved.", "ok");
      } catch (err) {
        banner(friendlyError(err), "error");
      }
    });
    $("coach-log-date").addEventListener("change", async function () {
      state.coachDate = $("coach-log-date").value || todayISO();
      await refreshCoachFood();
    });
    $("coach-prev-day").addEventListener("click", async function () {
      state.coachDate = shiftDate(state.coachDate, -1);
      $("coach-log-date").value = state.coachDate;
      await refreshCoachFood();
    });
    $("coach-next-day").addEventListener("click", async function () {
      state.coachDate = shiftDate(state.coachDate, 1);
      $("coach-log-date").value = state.coachDate;
      await refreshCoachFood();
    });
    $("coach-today-btn").addEventListener("click", async function () {
      state.coachDate = todayISO();
      $("coach-log-date").value = state.coachDate;
      await refreshCoachFood();
    });
    $("coach-log-scan-btn").addEventListener("click", function () {
      $("coach-scan-form").hidden = !$("coach-scan-form").hidden;
    });
    $("coach-scan-form").addEventListener("submit", async function (event) {
      event.preventDefault();
      if (!state.selectedClient) return;
      try {
        var payload = scanPayloadFrom("coach-scan-", state.selectedClient.user_id);
        var uploaded = await attachPhotosToPayload(payload, state.selectedClient.user_id, "coach");
        var res = await sb.from("body_scans").insert(payload);
        if (res.error) {
          if (uploaded.length) await sb.storage.from(PHOTO_BUCKET).remove(uploaded);
          throw res.error;
        }
        $("coach-scan-form").hidden = true;
        event.target.reset();
        $("coach-scan-date").value = todayISO();
        clearPhotoSet("coach");
        var scans = await loadScans(state.selectedClient.user_id);
        await renderScanSummary(scans, "coach-scan-stats", "coach-scan-chart", "coach-scan-history", false, "coach-scan-compare", "coach");
        banner("Client scan saved.", "ok");
      } catch (err) {
        banner(friendlyError(err), "error");
      }
    });
  }

  async function init() {
    if (!window.supabase || !window.supabase.createClient) {
      banner("The tracker could not load. Please refresh the page.", "error");
      return;
    }
    sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
      auth: { persistSession: true, detectSessionInUrl: true, flowType: "implicit" }
    });
    bind();
    setAuthMode("signin");
    renderLibrary();
    renderCoachGoToFoods();
    $("log-date").value = state.selectedDate;

    var hash = window.location.hash || "";
    if (hash.indexOf("type=recovery") !== -1) state.recovery = true;

    sb.auth.onAuthStateChange(function (event, session) {
      if (event === "PASSWORD_RECOVERY") {
        state.recovery = true;
        showRecovery();
      }
    });

    var current = await sb.auth.getSession();
    if (current.error) {
      banner(friendlyError(current.error), "error");
      showAuth();
      return;
    }
    await handleSession(current.data.session);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
