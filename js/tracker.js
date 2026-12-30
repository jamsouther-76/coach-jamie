(function () {
  "use strict";

  var SUPABASE_URL = "https://siorwyiacgxapqmqzaod.supabase.co";
  var SUPABASE_KEY = "sb_publishable_gaOfnznJ6Jiw5cW78QdZeA_HCkZuSJe";
  var COACH_ID = "d3bfb655-0b7f-4115-b085-326150d9c888";
  var MEALS = ["breakfast", "lunch", "dinner", "snack"];
  var MEAL_LABELS = {
    breakfast: "Breakfast",
    lunch: "Lunch",
    dinner: "Dinner",
    snack: "Snacks"
  };

  var FOODS = [
    { name: "Chicken breast, grilled", serving: "4 oz", cal: 187, p: 35, c: 0, f: 4, fiber: 0 },
    { name: "Chicken thigh, skinless", serving: "4 oz", cal: 236, p: 28, c: 0, f: 13, fiber: 0 },
    { name: "Turkey breast, roasted", serving: "4 oz", cal: 153, p: 34, c: 0, f: 1, fiber: 0 },
    { name: "Ground turkey, 93% lean", serving: "4 oz", cal: 170, p: 22, c: 0, f: 9, fiber: 0 },
    { name: "Lean ground beef, 93%", serving: "4 oz", cal: 170, p: 24, c: 0, f: 8, fiber: 0 },
    { name: "Sirloin steak, lean", serving: "4 oz", cal: 206, p: 31, c: 0, f: 8, fiber: 0 },
    { name: "Pork tenderloin", serving: "4 oz", cal: 163, p: 29, c: 0, f: 4, fiber: 0 },
    { name: "Salmon, baked", serving: "4 oz", cal: 233, p: 25, c: 0, f: 14, fiber: 0 },
    { name: "Cod, baked", serving: "4 oz", cal: 119, p: 26, c: 0, f: 1, fiber: 0 },
    { name: "Tilapia, baked", serving: "4 oz", cal: 145, p: 30, c: 0, f: 3, fiber: 0 },
    { name: "Shrimp, cooked", serving: "4 oz", cal: 112, p: 24, c: 0, f: 1, fiber: 0 },
    { name: "Tuna, canned in water", serving: "1 can (5 oz)", cal: 191, p: 42, c: 0, f: 1, fiber: 0 },
    { name: "Deli turkey", serving: "3 oz", cal: 90, p: 18, c: 2, f: 1, fiber: 0 },
    { name: "Deli chicken", serving: "3 oz", cal: 80, p: 16, c: 2, f: 1, fiber: 0 },
    { name: "Egg, large", serving: "1 egg", cal: 72, p: 6, c: 0.4, f: 5, fiber: 0 },
    { name: "Egg whites", serving: "1/2 cup", cal: 63, p: 13, c: 1, f: 0, fiber: 0 },
    { name: "Greek yogurt, nonfat", serving: "1 cup", cal: 133, p: 23, c: 9, f: 0.7, fiber: 0 },
    { name: "Greek yogurt, 2%", serving: "1 cup", cal: 170, p: 20, c: 8, f: 5, fiber: 0 },
    { name: "Cottage cheese, low-fat", serving: "1 cup", cal: 163, p: 28, c: 6, f: 2, fiber: 0 },
    { name: "Cottage cheese, 2%", serving: "1 cup", cal: 183, p: 24, c: 8, f: 5, fiber: 0 },
    { name: "Whey protein shake", serving: "1 scoop with water", cal: 120, p: 24, c: 3, f: 1.5, fiber: 0 },
    { name: "Fairlife / ultra-filtered milk", serving: "1 cup", cal: 120, p: 13, c: 6, f: 4.5, fiber: 0 },
    { name: "Milk, 2%", serving: "1 cup", cal: 122, p: 8, c: 12, f: 5, fiber: 0 },
    { name: "Unsweetened almond milk", serving: "1 cup", cal: 30, p: 1, c: 1, f: 2.5, fiber: 0 },
    { name: "String cheese, part-skim", serving: "1 stick", cal: 80, p: 7, c: 1, f: 5, fiber: 0 },
    { name: "Mozzarella, part-skim", serving: "1 oz", cal: 72, p: 7, c: 1, f: 4.5, fiber: 0 },
    { name: "Cheddar cheese", serving: "1 oz", cal: 114, p: 7, c: 0.4, f: 9, fiber: 0 },
    { name: "Tofu, firm", serving: "4 oz", cal: 88, p: 10, c: 2, f: 5, fiber: 1 },
    { name: "Tempeh", serving: "3 oz", cal: 160, p: 15, c: 9, f: 9, fiber: 0 },
    { name: "Black beans, cooked", serving: "1/2 cup", cal: 114, p: 8, c: 20, f: 0.5, fiber: 8 },
    { name: "Chickpeas, cooked", serving: "1/2 cup", cal: 134, p: 7, c: 22, f: 2, fiber: 6 },
    { name: "Lentils, cooked", serving: "1/2 cup", cal: 115, p: 9, c: 20, f: 0.4, fiber: 8 },
    { name: "Edamame, shelled", serving: "1/2 cup", cal: 95, p: 8, c: 8, f: 4, fiber: 4 },
    { name: "Protein bar, typical", serving: "1 bar", cal: 200, p: 20, c: 22, f: 7, fiber: 8 },
    { name: "Oats, dry", serving: "1/2 cup", cal: 150, p: 5, c: 27, f: 3, fiber: 4 },
    { name: "Oatmeal, cooked", serving: "1 cup", cal: 166, p: 6, c: 28, f: 4, fiber: 4 },
    { name: "Brown rice, cooked", serving: "1 cup", cal: 216, p: 5, c: 45, f: 2, fiber: 4 },
    { name: "White rice, cooked", serving: "1 cup", cal: 205, p: 4, c: 45, f: 0.4, fiber: 1 },
    { name: "Quinoa, cooked", serving: "1 cup", cal: 222, p: 8, c: 39, f: 4, fiber: 5 },
    { name: "Sweet potato, baked", serving: "1 medium", cal: 103, p: 2, c: 24, f: 0, fiber: 4 },
    { name: "Potato, baked", serving: "1 medium", cal: 161, p: 4, c: 37, f: 0, fiber: 4 },
    { name: "Whole wheat bread", serving: "1 slice", cal: 81, p: 4, c: 14, f: 1, fiber: 2 },
    { name: "Whole wheat tortilla", serving: "1 medium", cal: 130, p: 4, c: 22, f: 3, fiber: 3 },
    { name: "Pasta, cooked", serving: "1 cup", cal: 221, p: 8, c: 43, f: 1, fiber: 3 },
    { name: "Rice cakes", serving: "2 cakes", cal: 70, p: 1, c: 15, f: 0.5, fiber: 0.5 },
    { name: "Banana", serving: "1 medium", cal: 105, p: 1, c: 27, f: 0.4, fiber: 3 },
    { name: "Apple", serving: "1 medium", cal: 95, p: 0.5, c: 25, f: 0.3, fiber: 4 },
    { name: "Orange", serving: "1 medium", cal: 62, p: 1, c: 15, f: 0.2, fiber: 3 },
    { name: "Blueberries", serving: "1 cup", cal: 84, p: 1, c: 21, f: 0.5, fiber: 4 },
    { name: "Strawberries", serving: "1 cup", cal: 49, p: 1, c: 12, f: 0.5, fiber: 3 },
    { name: "Raspberries", serving: "1 cup", cal: 64, p: 1, c: 15, f: 0.8, fiber: 8 },
    { name: "Grapes", serving: "1 cup", cal: 104, p: 1, c: 27, f: 0.2, fiber: 1 },
    { name: "Mango", serving: "1 cup", cal: 99, p: 1, c: 25, f: 0.6, fiber: 3 },
    { name: "Pineapple", serving: "1 cup", cal: 82, p: 1, c: 22, f: 0.2, fiber: 2 },
    { name: "Avocado", serving: "1/2 fruit", cal: 120, p: 1.5, c: 6, f: 11, fiber: 5 },
    { name: "Almonds", serving: "1 oz", cal: 164, p: 6, c: 6, f: 14, fiber: 4 },
    { name: "Walnuts", serving: "1 oz", cal: 185, p: 4, c: 4, f: 18, fiber: 2 },
    { name: "Peanut butter", serving: "2 tbsp", cal: 191, p: 7, c: 7, f: 16, fiber: 2 },
    { name: "Almond butter", serving: "2 tbsp", cal: 196, p: 7, c: 6, f: 18, fiber: 3 },
    { name: "Olive oil", serving: "1 tbsp", cal: 119, p: 0, c: 0, f: 14, fiber: 0 },
    { name: "Chia seeds", serving: "1 tbsp", cal: 58, p: 2, c: 5, f: 4, fiber: 4 },
    { name: "Ground flaxseed", serving: "1 tbsp", cal: 37, p: 1, c: 2, f: 3, fiber: 2 },
    { name: "Pumpkin seeds", serving: "1 oz", cal: 158, p: 9, c: 4, f: 14, fiber: 2 },
    { name: "Hummus", serving: "2 tbsp", cal: 70, p: 2, c: 6, f: 5, fiber: 2 },
    { name: "Broccoli, cooked", serving: "1 cup", cal: 55, p: 4, c: 11, f: 0.6, fiber: 5 },
    { name: "Spinach, raw", serving: "2 cups", cal: 14, p: 2, c: 2, f: 0, fiber: 1 },
    { name: "Mixed greens", serving: "2 cups", cal: 10, p: 1, c: 2, f: 0, fiber: 1 },
    { name: "Green beans", serving: "1 cup", cal: 31, p: 2, c: 7, f: 0, fiber: 3 },
    { name: "Asparagus", serving: "1 cup", cal: 27, p: 3, c: 5, f: 0, fiber: 3 },
    { name: "Bell pepper", serving: "1 cup", cal: 30, p: 1, c: 7, f: 0, fiber: 2 },
    { name: "Cucumber", serving: "1 cup", cal: 16, p: 1, c: 4, f: 0, fiber: 1 },
    { name: "Tomato", serving: "1 medium", cal: 22, p: 1, c: 5, f: 0, fiber: 1 },
    { name: "Carrots", serving: "1 cup", cal: 52, p: 1, c: 12, f: 0, fiber: 4 },
    { name: "Zucchini", serving: "1 cup", cal: 20, p: 1, c: 4, f: 0, fiber: 1 },
    { name: "Cauliflower", serving: "1 cup", cal: 27, p: 2, c: 5, f: 0, fiber: 2 },
    { name: "Brussels sprouts", serving: "1 cup", cal: 56, p: 4, c: 11, f: 0.8, fiber: 4 },
    { name: "Kale, raw", serving: "1 cup", cal: 7, p: 1, c: 1, f: 0, fiber: 1 }
  ];

  // Add or edit Coach Jamie's one-tap foods here. Use null for unknown values.
  const COACH_GOTO_FOODS = [
    { name: "Ryse Loaded Protein", serving: "1 scoop", cal: 149, p: 25, c: 4, f: 2.5, fiber: null, notes: "" },
    { name: "Unicity Unimate Raspberry Pomegranate", serving: "", cal: 15, p: null, c: 3, f: null, fiber: null, notes: "May help reduce cravings; take ~15 min before meals." },
    { name: "Unicity Balance", serving: "", cal: 15, p: null, c: 5, f: null, fiber: null, notes: "" },
    { name: "Oikos Greek Yogurt", serving: "", cal: 130, p: 20, c: 6, f: 3, fiber: null, notes: "" },
    { name: "Chobani Vanilla Coffee Creamer", serving: "", cal: 35, p: null, c: 5, f: 1.5, fiber: null, notes: "" },
    { name: "Olipop", serving: "", cal: 40, p: null, c: null, f: null, fiber: null, notes: "" },
    // Nutrition sources for the meal-planning foods below.
    // Annie's: calories, protein, and fat from Coach Jamie; carbs and fiber from Annie's official label,
    // matching 280 cal, 15 g protein, and 4 g fat:
    // https://www.annies.com/products/super-mac-shapes-real-aged-cheddar
    // USDA FoodData Central (https://fdc.nal.usda.gov/food-details/<FDC ID>/nutrients):
    // 171477 chicken breast, roasted: 6 oz cooked (1 oz = 28.35 g).
    // 169967 broccoli, cooked: 1 cup chopped = 156 g; used as the closest USDA value for oven-roasted broccoli.
    // 173573 avocado oil: 1 tsp = 4.5 g.
    // 168483 sweet potato, baked: 1 medium = 114 g.
    // 173410 butter, salted: 1 pat = 5 g.
    // 169249 green leaf lettuce: 2 cups shredded = 72 g.
    // 173420 feta: 1 oz.
    // 171417 vinegar and oil dressing: 1 Tbsp = 16 g.
    // 2634171 Mezzetta Kalamata pitted Greek olives (USDA branded label data): 4 olives = 35 cal,
    //        0 g protein, 3 g carbs, 3 g fat, 2 g fiber; scaled to 5 olives.
    // 172182 cottage cheese, low-fat 2%: 1/2 cup = 113 g.
    // 169238 kale, cooked: 1 cup = 118 g; used as the closest USDA value for wilted/sautéed kale.
    // Totals are calculated from unrounded values; calories are rounded to whole numbers and grams to 0.1 g.
    { name: "Annie's Protein Mac & Cheese", serving: "1 serving", cal: 280, p: 15, c: 45, f: 4, fiber: 6, notes: "" },
    { name: "Chicken Breast, baked", serving: "6 oz cooked", cal: 281, p: 52.8, c: 0, f: 6.1, fiber: 0, notes: "" },
    { name: "Broccoli, oven-roasted with avocado oil", serving: "1 cup, with ~1 tsp avocado oil", cal: 94, p: 3.7, c: 11.2, f: 5.1, fiber: 5.1, notes: "" },
    { name: "Sweet Potato, baked", serving: "1 medium", cal: 103, p: 2.3, c: 23.6, f: 0.2, fiber: 3.8, notes: "" },
    { name: "Real Butter", serving: "1 pat (~1 tsp)", cal: 36, p: 0, c: 0, f: 4.1, fiber: 0, notes: "" },
    { name: "Small Greek Salad", serving: "2 cups greens, 1 oz feta, 5 Kalamata olives, 1 Tbsp oil & vinegar dressing", cal: 202, p: 5, c: 7.3, f: 18, fiber: 3.4, notes: "" },
    { name: "Cottage Cheese, low-fat", serving: "1/2 cup (2% milkfat)", cal: 92, p: 11.8, c: 5.4, f: 2.6, fiber: 0, notes: "" },
    { name: "Kale, wilted/sautéed", serving: "1 cup, with ~1 tsp avocado oil", cal: 82, p: 3.5, c: 6.3, f: 5.9, fiber: 4.7, notes: "" }
  ];

  var state = {
    mode: "signin",
    user: null,
    profile: null,
    selectedDate: todayISO(),
    foods: [],
    scans: [],
    selectedFood: null,
    multiplier: 1,
    clients: [],
    selectedClient: null,
    coachDate: todayISO(),
    recovery: false,
    photos: {
      client: { front: null, side: null },
      coach: { front: null, side: null }
    },
    signedUrls: {},
    compareView: {
      client: { pose: "front" },
      coach: { pose: "front" }
    },
    scanner: null,
    scannerBusy: false
  };

  var PHOTO_BUCKET = "body-scan-photos";
  var SOURCE_LABELS = {
    manual: "Manual / tape",
    inbody: "InBody",
    smart_scale: "Smart scale",
    navy_estimate: "Navy estimate",
    clinic_scan: "Clinic scan",
    methreesixty: "MeThreeSixty 3D Scan"
  };

  var sb = null;

  function $(id) {
    return document.getElementById(id);
  }

  function todayISO() {
    var d = new Date();
    return toISODate(d);
  }

  function toISODate(d) {
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function shiftDate(iso, days) {
    var parts = iso.split("-").map(Number);
    var d = new Date(parts[0], parts[1] - 1, parts[2]);
    d.setDate(d.getDate() + days);
    return toISODate(d);
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function num(value, fallback) {
    var n = Number(value);
    return Number.isFinite(n) ? n : fallback;
  }

  function round1(n) {
    return Math.round(n * 10) / 10;
  }

  function banner(message, kind) {
    var el = $("global-banner");
    el.textContent = message || "";
    el.className = "banner" + (message ? " is-visible banner-" + (kind || "info") : "");
  }

  function friendlyError(error) {
    if (!error) return "Something went wrong. Please try again.";
    var msg = error.message || String(error);
    if (/invalid login/i.test(msg)) return "Email or password did not match. Please try again.";
    if (/email not confirmed/i.test(msg)) return "Please confirm your email, then sign in.";
    if (/already registered/i.test(msg) || /already been registered/i.test(msg)) {
      return "That email already has an account. Try signing in.";
    }
    if (/password/i.test(msg) && /least/i.test(msg)) return "Please use a password with at least 6 characters.";
    return msg;
  }

  function redirectUrl() {
    return window.location.origin + window.location.pathname;
  }

  function isCoach() {
    return state.user && state.user.id === COACH_ID;
  }

  function setAuthMode(mode) {
    state.mode = mode;
    var signup = mode === "signup";
    var forgot = mode === "forgot";
    $("tab-signin").setAttribute("aria-selected", mode === "signin" ? "true" : "false");
    $("tab-signup").setAttribute("aria-selected", signup ? "true" : "false");
    $("name-field").hidden = !signup;
    $("password-field").hidden = forgot;
    $("password").required = !forgot;
    $("full-name").required = signup;
    $("auth-title").textContent = forgot ? "Reset password" : signup ? "Create your account" : "Welcome back";
    $("auth-lead").textContent = forgot
      ? "Enter your email and we will send a reset link."
      : signup
        ? "Create a private tracker account with your email."
        : "Sign in to log today’s meals and check-ins.";
    $("auth-submit").textContent = forgot ? "Send reset link" : signup ? "Create Account" : "Sign In";
    $("forgot-btn").hidden = forgot;
    $("password").autocomplete = signup ? "new-password" : "current-password";
  }

  function showAuth() {
    $("auth-shell").hidden = false;
    $("app-shell").hidden = true;
    $("recovery-shell").hidden = true;
    $("sign-out-btn").hidden = true;
  }

  function showRecovery() {
    $("auth-shell").hidden = true;
    $("app-shell").hidden = true;
    $("recovery-shell").hidden = false;
    $("sign-out-btn").hidden = false;
  }

  function showApp() {
    $("auth-shell").hidden = true;
    $("recovery-shell").hidden = true;
    $("app-shell").hidden = false;
    $("sign-out-btn").hidden = false;
    $("tab-coach").hidden = !isCoach();
    $("main-tabs").classList.toggle("has-coach", isCoach());
  }

  function selectTab(name) {
    banner("");
    closeScanner();
    ["food", "scan", "coach"].forEach(function (key) {
      var selected = key === name;
      $("tab-" + key).setAttribute("aria-selected", selected ? "true" : "false");
      $("panel-" + key).hidden = !selected;
    });
  }

  async function upsertProfile(user, fullName) {
    var payload = {
      user_id: user.id,
      email: user.email || "",
      full_name: fullName || (user.user_metadata && user.user_metadata.full_name) || ""
    };
    var existing = await sb.from("tracker_profiles").select("user_id, full_name").eq("user_id", user.id).maybeSingle();
    if (existing.error) throw existing.error;
    if (existing.data) {
      var updates = { email: payload.email };
      if (payload.full_name && !existing.data.full_name) updates.full_name = payload.full_name;
      else if (payload.full_name && fullName) updates.full_name = payload.full_name;
      var updated = await sb.from("tracker_profiles").update(updates).eq("user_id", user.id);
      if (updated.error) throw updated.error;
    } else {
      var inserted = await sb.from("tracker_profiles").insert(payload);
      if (inserted.error) throw inserted.error;
    }
  }

  async function loadProfile() {
    var res = await sb.from("tracker_profiles").select("*").eq("user_id", state.user.id).maybeSingle();
    if (res.error) throw res.error;
    if (!res.data) {
      await upsertProfile(state.user);
      res = await sb.from("tracker_profiles").select("*").eq("user_id", state.user.id).maybeSingle();
      if (res.error) throw res.error;
    }
    state.profile = res.data;
    $("welcome-name").textContent = state.profile.full_name || "Welcome";
    $("welcome-email").textContent = state.profile.email || state.user.email || "";
    $("goal-note-display").textContent = state.profile.goal_note || "";
    $("goal-cal").value = state.profile.daily_calories;
    $("goal-protein").value = state.profile.daily_protein_g;
    $("goal-carbs").value = state.profile.daily_carbs_g;
    $("goal-fat").value = state.profile.daily_fat_g;
    $("profile-height").value = state.profile.height_in || "";
    $("profile-sex").value = state.profile.sex || "";
  }

  async function loadFoods() {
    var res = await sb
      .from("food_logs")
      .select("*")
      .eq("user_id", state.user.id)
      .eq("log_date", state.selectedDate)
      .order("created_at", { ascending: true });
    if (res.error) throw res.error;
    state.foods = res.data || [];
    renderMacros();
    renderDailyLog();
  }

  async function loadScans(userId) {
    var res = await sb
      .from("body_scans")
      .select("*")
      .eq("user_id", userId)
      .order("scan_date", { ascending: false })
      .order("created_at", { ascending: false });
    if (res.error) throw res.error;
    return res.data || [];
  }

  function loggedMacro(value) {
    return value == null ? "—" : round1(num(value, 0)) + "g";
  }

  function scaledNutrient(value, mult) {
    return value == null ? null : round1(value * mult);
  }

  function renderCoachGoToFoods() {
    $("coach-goto-list").innerHTML = COACH_GOTO_FOODS.map(function (food, idx) {
      var details = [];
      if (food.serving) details.push(food.serving);
      if (food.cal != null) details.push(food.cal + " cal");
      if (food.p != null) details.push("P " + food.p + "g");
      if (food.c != null) details.push("C " + food.c + "g");
      if (food.f != null) details.push("F " + food.f + "g");
      return (
        '<button class="food-chip coach-goto-chip" type="button" data-goto-index="' + idx + '" aria-label="Log ' + escapeHtml(food.name + ', ' + details.join(', ')) + '">' +
        "<span><strong>" + escapeHtml(food.name) + "</strong><span>" + escapeHtml(details.join(" · ")) + "</span>" +
        (food.notes ? '<span class="coach-goto-note">' + escapeHtml(food.notes) + "</span>" : "") +
        '</span><span class="coach-goto-add" aria-hidden="true">+</span></button>'
      );
    }).join("");
  }

  function totalsFor(rows) {
    return rows.reduce(
      function (acc, row) {
        acc.cal += num(row.calories, 0);
        acc.p += num(row.protein_g, 0);
        acc.c += num(row.carbs_g, 0);
        acc.f += num(row.fat_g, 0);
        acc.fiber += num(row.fiber_g, 0);
        return acc;
      },
      { cal: 0, p: 0, c: 0, f: 0, fiber: 0 }
    );
  }

  function renderMacros() {
    var t = totalsFor(state.foods);
    var goals = state.profile || {
      daily_calories: 1800,
      daily_protein_g: 130,
      daily_carbs_g: 175,
      daily_fat_g: 60
    };
    var items = [
      { label: "Calories", used: t.cal, goal: goals.daily_calories, unit: "" },
      { label: "Protein", used: t.p, goal: goals.daily_protein_g, unit: "g" },
      { label: "Carbs", used: t.c, goal: goals.daily_carbs_g, unit: "g" },
      { label: "Fat", used: t.f, goal: goals.daily_fat_g, unit: "g" }
    ];
    $("macro-dashboard").innerHTML = items
      .map(function (item) {
        var remaining = item.goal - item.used;
        var pct = item.goal > 0 ? Math.min(100, (item.used / item.goal) * 100) : 0;
        var over = item.used > item.goal;
        return (
          '<article class="macro-card">' +
          '<div class="macro-label">' +
          escapeHtml(item.label) +
          "</div>" +
          '<div class="macro-value">' +
          round1(item.used) +
          item.unit +
          "</div>" +
          '<div class="macro-sub">' +
          (remaining >= 0 ? round1(remaining) + item.unit + " remaining" : round1(Math.abs(remaining)) + item.unit + " over") +
          " · goal " +
          item.goal +
          item.unit +
          "</div>" +
          '<div class="bar' +
          (over ? " is-over" : "") +
          '"><span style="width:' +
          pct +
          '%"></span></div>' +
          "</article>"
        );
      })
      .join("");
  }

  function renderDailyLog() {
    var html = MEALS.map(function (meal) {
      var rows = state.foods.filter(function (row) {
        return row.meal_type === meal;
      });
      var t = totalsFor(rows);
      var body = rows.length
        ? rows
            .map(function (row) {
              return (
                '<div class="log-item">' +
                "<div><strong>" +
                escapeHtml(row.food_name) +
                "</strong>" +
                '<div class="log-macros">' +
                (row.serving_size ? escapeHtml(row.serving_size) + " · " : "") +
                round1(num(row.calories, 0)) +
                " cal · P " +
                loggedMacro(row.protein_g) +
                " · C " +
                loggedMacro(row.carbs_g) +
                " · F " +
                loggedMacro(row.fat_g) +
                "</div></div>" +
                '<button class="icon-btn" type="button" data-delete-food="' +
                escapeHtml(row.id) +
                '" aria-label="Delete ' +
                escapeHtml(row.food_name) +
                '">Delete</button>' +
                "</div>"
              );
            })
            .join("")
        : '<p class="empty-state">No foods logged yet.</p>';
      return (
        '<article class="meal-card"><div class="meal-head"><h3>' +
        MEAL_LABELS[meal] +
        "</h3><span>" +
        round1(t.cal) +
        " cal</span></div>" +
        body +
        "</article>"
      );
    }).join("");
    $("daily-log").innerHTML = html;
  }

  function renderLibrary() {
    var q = ($("food-search").value || "").trim().toLowerCase();
    var list = FOODS.filter(function (food) {
      return !q || food.name.toLowerCase().indexOf(q) !== -1;
    });
    $("food-library").innerHTML = list
      .map(function (food, idx) {
        var selected = state.selectedFood && state.selectedFood.name === food.name;
        return (
          '<button class="food-chip' +
          (selected ? " is-selected" : "") +
          '" type="button" data-food-index="' +
          FOODS.indexOf(food) +
          '"><span><strong>' +
          escapeHtml(food.name) +
          "</strong><span>" +
          escapeHtml(food.serving) +
          " · " +
          food.cal +
          " cal · P " +
          food.p +
          "g</span></span><span>" +
          food.c +
          "c / " +
          food.f +
          "f</span></button>"
        );
      })
      .join("");
    if (!list.length) {
      $("food-library").innerHTML = '<p class="empty-state">No matching foods. Try a custom entry.</p>';
    }
  }

  function scaledFood(food, mult) {
    return {
      food_name: food.name,
      serving_size: (mult === 1 ? (food.serving || "") : mult + " × " + (food.serving || "serving")),
      calories: scaledNutrient(food.cal, mult),
      protein_g: scaledNutrient(food.p, mult),
      carbs_g: scaledNutrient(food.c, mult),
      fat_g: scaledNutrient(food.f, mult),
      fiber_g: scaledNutrient(food.fiber, mult)
    };
  }

  function currentMultiplier() {
    var custom = num($("custom-mult").value, state.multiplier);
    return custom > 0 ? custom : state.multiplier;
  }

  async function insertFood(entry) {
    var payload = {
      user_id: state.user.id,
      log_date: entry.log_date || state.selectedDate,
      meal_type: entry.meal_type,
      food_name: entry.food_name,
      serving_size: entry.serving_size || "",
      calories: entry.calories,
      protein_g: entry.protein_g,
      carbs_g: entry.carbs_g,
      fat_g: entry.fat_g,
      fiber_g: entry.fiber_g === null ? null : (entry.fiber_g || 0),
      notes: entry.notes || ""
    };
    var res = await sb.from("food_logs").insert(payload);
    if (res.error) throw res.error;
    if (entry.log_date && state.selectedDate !== entry.log_date) {
      state.selectedDate = entry.log_date;
      $("log-date").value = entry.log_date;
    }
    await loadFoods();
    banner("Logged " + payload.food_name + ".", "ok");
  }

  function bmiFrom(weight, height) {
    if (!weight || !height) return null;
    return round1((weight / (height * height)) * 703);
  }

  function navyEstimate() {
    var height = num($("profile-height").value || (state.profile && state.profile.height_in), 0);
    var sex = $("profile-sex").value || (state.profile && state.profile.sex) || "";
    var neck = num($("scan-neck").value, 0);
    var waist = num($("scan-waist").value, 0);
    var hips = num($("scan-hips").value, 0);
    var weight = num($("scan-weight").value, 0);
    if (!height || !sex || !neck || !waist || (sex === "female" && !hips)) {
      throw new Error("Add height and sex in Macro Goals, plus neck, waist, and hips for women.");
    }
    var bf;
    if (sex === "male") {
      if (waist - neck <= 0) throw new Error("Waist needs to be larger than neck for this estimate.");
      bf = 86.01 * Math.log10(waist - neck) - 70.041 * Math.log10(height) + 36.76;
    } else {
      if (waist + hips - neck <= 0) throw new Error("Please check waist, hips, and neck measurements.");
      bf = 163.205 * Math.log10(waist + hips - neck) - 97.684 * Math.log10(height) - 78.387;
    }
    bf = Math.max(2, Math.min(75, round1(bf)));
    $("scan-bf").value = bf;
    $("scan-source").value = "navy_estimate";
    if (weight) {
      var lean = round1(weight * (1 - bf / 100));
      $("scan-muscle").value = lean;
      var bmi = bmiFrom(weight, height);
      if (bmi) $("scan-bmi").value = bmi;
    }
    banner("Navy estimate filled in: about " + bf + "% body fat. Save the check-in when you are ready.", "ok");
  }

  function deltaBadge(current, previous, invert) {
    if (current == null || previous == null) return '<span class="delta">First scan</span>';
    var diff = round1(current - previous);
    if (diff === 0) return '<span class="delta">No change</span>';
    var improved = invert ? diff < 0 : diff > 0;
    var cls = improved ? "down" : "up";
    var sign = diff > 0 ? "+" : "";
    return '<span class="delta ' + cls + '">' + sign + diff + "</span>";
  }

  async function renderScanSummary(scans, statsId, chartId, historyId, allowDelete, compareId, kind) {
    var latest = scans[0];
    var prev = scans[1];
    var stats = [
      { key: "weight_lbs", label: "Weight", unit: " lbs", invert: true },
      { key: "body_fat_pct", label: "Body fat", unit: "%", invert: true },
      { key: "muscle_mass_lbs", label: "Muscle", unit: " lbs", invert: false },
      { key: "waist_in", label: "Waist", unit: " in", invert: true }
    ];
    $(statsId).innerHTML = stats
      .map(function (item) {
        var value = latest ? latest[item.key] : null;
        return (
          '<article class="stat-card"><div class="stat-label">' +
          item.label +
          '</div><div class="stat-value">' +
          (value == null ? "—" : round1(num(value, 0)) + item.unit) +
          "</div>" +
          deltaBadge(value == null ? null : num(value, 0), prev && prev[item.key] != null ? num(prev[item.key], 0) : null, item.invert) +
          "</article>"
        );
      })
      .join("");

    $(chartId).innerHTML = buildChart(scans.slice().reverse());
    if (!scans.length) {
      $(historyId).innerHTML = '<p class="empty-state">No check-ins yet. Your first scan will show up here.</p>';
      if (compareId) {
        $(compareId).hidden = true;
        $(compareId).innerHTML = "";
      }
      return;
    }
    $(historyId).innerHTML = scans
      .map(function (scan) {
        var thumbs = "";
        if (scan.front_photo_path || scan.side_photo_path) {
          thumbs =
            '<div class="scan-thumbs">' +
            (scan.front_photo_path
              ? '<figure><img data-photo-path="' + escapeHtml(scan.front_photo_path) + '" alt="Front progress photo"><figcaption>Front</figcaption></figure>'
              : "") +
            (scan.side_photo_path
              ? '<figure><img data-photo-path="' + escapeHtml(scan.side_photo_path) + '" alt="Side progress photo"><figcaption>Side</figcaption></figure>'
              : "") +
            "</div>";
        }
        return (
          '<article class="scan-card"><div class="scan-meta"><div><strong>' +
          escapeHtml(scan.scan_date) +
          "</strong><div class=\"muted\">" +
          escapeHtml(SOURCE_LABELS[scan.scan_source] || scan.scan_source || "Manual / tape") +
          "</div></div>" +
          (allowDelete
            ? '<button class="icon-btn" type="button" data-delete-scan="' +
              escapeHtml(scan.id) +
              '">Delete</button>'
            : "") +
          "</div><p class=\"log-macros\">" +
          [
            scan.weight_lbs != null ? round1(scan.weight_lbs) + " lbs" : null,
            scan.body_fat_pct != null ? round1(scan.body_fat_pct) + "% fat" : null,
            scan.muscle_mass_lbs != null ? round1(scan.muscle_mass_lbs) + " lbs muscle" : null,
            scan.waist_in != null ? "waist " + round1(scan.waist_in) + " in" : null
          ]
            .filter(Boolean)
            .join(" · ") +
          "</p>" +
          thumbs +
          "</article>"
        );
      })
      .join("");
    await hydrateSignedImages($(historyId));
    if (compareId) await renderCompare(scans, compareId, kind || "client");
  }

  function buildChart(scans) {
    if (!scans.length) {
      return '<p class="empty-state">Trend chart appears after your first check-in.</p>';
    }
    var w = 640;
    var h = 72;
    var padX = 18;
    var series = [
      { key: "weight_lbs", color: "#e8358a", label: "Weight (lbs)" },
      { key: "body_fat_pct", color: "#141216", label: "Body fat %" },
      { key: "waist_in", color: "#9b145c", label: "Waist (in)" }
    ];
    return series
      .map(function (s) {
        var pts = scans
          .map(function (scan, i) {
            return scan[s.key] == null ? null : { i: i, v: num(scan[s.key], 0) };
          })
          .filter(Boolean);
        var latest = pts.length ? pts[pts.length - 1].v : "—";
        var body = '<p class="empty-state">No values yet</p>';
        if (pts.length) {
          var vals = pts.map(function (p) {
            return p.v;
          });
          var min = Math.min.apply(null, vals);
          var max = Math.max.apply(null, vals);
          if (min === max) {
            min -= 1;
            max += 1;
          }
          var coords = pts.map(function (p) {
            var x = padX + (scans.length === 1 ? (w - padX * 2) / 2 : (p.i / (scans.length - 1)) * (w - padX * 2));
            var y = 54 - ((p.v - min) / (max - min)) * 36;
            return { x: x, y: y };
          });
          var d = coords
            .map(function (p, idx) {
              return (idx ? "L" : "M") + p.x.toFixed(1) + " " + p.y.toFixed(1);
            })
            .join(" ");
          var dots = coords
            .map(function (p) {
              return '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="5" fill="' + s.color + '"></circle>';
            })
            .join("");
          body =
            '<svg viewBox="0 0 ' +
            w +
            " " +
            h +
            '" role="img" aria-label="' +
            escapeHtml(s.label) +
            ' trend"><path d="' +
            d +
            '" fill="none" stroke="' +
            s.color +
            '" stroke-width="4"></path>' +
            dots +
            "</svg>";
        }
        return (
          '<div class="spark-row"><div class="spark-head"><span>' +
          escapeHtml(s.label) +
          "</span><strong style=\"color:" +
          s.color +
          '">' +
          latest +
          "</strong></div>" +
          body +
          "</div>"
        );
      })
      .join("");
  }

  function photoSlot(kind) {
    return kind === "coach" ? state.photos.coach : state.photos.client;
  }

  function photoIds(kind) {
    if (kind === "coach") {
      return {
        frontInput: "coach-scan-front-photo",
        sideInput: "coach-scan-side-photo",
        frontPreview: "coach-scan-front-preview",
        sidePreview: "coach-scan-side-preview",
        frontClear: "coach-scan-front-clear",
        sideClear: "coach-scan-side-clear"
      };
    }
    return {
      frontInput: "scan-front-photo",
      sideInput: "scan-side-photo",
      frontPreview: "scan-front-preview",
      sidePreview: "scan-side-preview",
      frontClear: "scan-front-clear",
      sideClear: "scan-side-clear"
    };
  }

  function clearPhoto(kind, pose) {
    var slot = photoSlot(kind);
    var ids = photoIds(kind);
    if (slot[pose] && slot[pose].previewUrl) URL.revokeObjectURL(slot[pose].previewUrl);
    slot[pose] = null;
    $(ids[pose + "Input"]).value = "";
    $(ids[pose + "Preview"]).hidden = true;
    $(ids[pose + "Preview"]).removeAttribute("src");
    $(ids[pose + "Clear"]).hidden = true;
  }

  function clearPhotoSet(kind) {
    clearPhoto(kind, "front");
    clearPhoto(kind, "side");
  }

  function loadImageElement(file) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        URL.revokeObjectURL(url);
        resolve(img);
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error("Please choose a JPEG, PNG, or WebP photo."));
      };
      img.src = url;
    });
  }

  async function compressPhoto(file) {
    if (!file) return null;
    var source;
    if (window.createImageBitmap) {
      try {
        source = await createImageBitmap(file);
      } catch (err) {
        source = await loadImageElement(file);
      }
    } else {
      source = await loadImageElement(file);
    }
    var width = source.width;
    var height = source.height;
    var longest = Math.max(width, height);
    var scale = longest > 1200 ? 1200 / longest : 1;
    var canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    var ctx = canvas.getContext("2d");
    ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
    if (source.close) source.close();
    var blob = await new Promise(function (resolve, reject) {
      canvas.toBlob(
        function (result) {
          if (result) resolve(result);
          else reject(new Error("Could not prepare that photo. Please try another image."));
        },
        "image/jpeg",
        0.85
      );
    });
    return blob;
  }

  async function setPhotoFromInput(kind, pose, file) {
    if (!file) {
      clearPhoto(kind, pose);
      return;
    }
    var blob = await compressPhoto(file);
    var slot = photoSlot(kind);
    var ids = photoIds(kind);
    if (slot[pose] && slot[pose].previewUrl) URL.revokeObjectURL(slot[pose].previewUrl);
    var previewUrl = URL.createObjectURL(blob);
    slot[pose] = { blob: blob, previewUrl: previewUrl };
    $(ids[pose + "Preview"]).src = previewUrl;
    $(ids[pose + "Preview"]).hidden = false;
    $(ids[pose + "Clear"]).hidden = false;
  }

  async function uploadScanPhoto(userId, pose, blob, stamp) {
    var path = userId + "/" + stamp + "-" + pose + ".jpg";
    var res = await sb.storage.from(PHOTO_BUCKET).upload(path, blob, {
      contentType: "image/jpeg",
      upsert: false
    });
    if (res.error) throw res.error;
    return path;
  }

  async function attachPhotosToPayload(payload, userId, kind) {
    var slot = photoSlot(kind);
    var stamp = Date.now();
    var uploaded = [];
    try {
      if (slot.front) {
        payload.front_photo_path = await uploadScanPhoto(userId, "front", slot.front.blob, stamp);
        uploaded.push(payload.front_photo_path);
      }
      if (slot.side) {
        payload.side_photo_path = await uploadScanPhoto(userId, "side", slot.side.blob, stamp);
        uploaded.push(payload.side_photo_path);
      }
      return uploaded;
    } catch (err) {
      if (uploaded.length) await sb.storage.from(PHOTO_BUCKET).remove(uploaded);
      throw err;
    }
  }

  async function signedPhotoUrl(path) {
    if (!path) return "";
    if (state.signedUrls[path]) return state.signedUrls[path];
    var res = await sb.storage.from(PHOTO_BUCKET).createSignedUrl(path, 3600);
    if (res.error) throw res.error;
    state.signedUrls[path] = res.data.signedUrl;
    return res.data.signedUrl;
  }

  async function hydrateSignedImages(root) {
    var images = root.querySelectorAll("img[data-photo-path]");
    for (var i = 0; i < images.length; i++) {
      var img = images[i];
      var path = img.getAttribute("data-photo-path");
      try {
        img.src = await signedPhotoUrl(path);
        img.hidden = false;
      } catch (err) {
        img.alt = "Photo unavailable";
      }
    }
  }

  function scansWithPhotos(scans) {
    return scans.filter(function (scan) {
      return scan.front_photo_path || scan.side_photo_path;
    });
  }

  async function renderCompare(scans, compareId, kind) {
    var el = $(compareId);
    var photoScans = scansWithPhotos(scans).slice().sort(function (a, b) {
      return a.scan_date < b.scan_date ? -1 : a.scan_date > b.scan_date ? 1 : 0;
    });
    if (photoScans.length < 2) {
      el.hidden = true;
      el.innerHTML = "";
      return;
    }
    var view = state.compareView[kind];
    var beforeId = view.beforeId || photoScans[0].id;
    var afterId = view.afterId || photoScans[photoScans.length - 1].id;
    if (!photoScans.some(function (scan) { return scan.id === beforeId; })) beforeId = photoScans[0].id;
    if (!photoScans.some(function (scan) { return scan.id === afterId; })) afterId = photoScans[photoScans.length - 1].id;
    view.beforeId = beforeId;
    view.afterId = afterId;
    var pose = view.pose === "side" ? "side" : "front";
    var before = photoScans.find(function (scan) { return scan.id === beforeId; });
    var after = photoScans.find(function (scan) { return scan.id === afterId; });
    var beforePath = pose === "side" ? before.side_photo_path : before.front_photo_path;
    var afterPath = pose === "side" ? after.side_photo_path : after.front_photo_path;
    el.hidden = false;
    el.innerHTML =
      "<h3>Before &amp; After</h3>" +
      '<p class="help-text">Compare two check-ins with progress photos.</p>' +
      '<div class="form-grid two">' +
      '<div class="field"><label for="' + compareId + '-before">Before</label><select id="' + compareId + '-before" data-compare-before="' + kind + '">' +
      photoScans.map(function (scan) {
        return '<option value="' + escapeHtml(scan.id) + '"' + (scan.id === beforeId ? " selected" : "") + ">" + escapeHtml(scan.scan_date) + "</option>";
      }).join("") +
      "</select></div>" +
      '<div class="field"><label for="' + compareId + '-after">After</label><select id="' + compareId + '-after" data-compare-after="' + kind + '">' +
      photoScans.map(function (scan) {
        return '<option value="' + escapeHtml(scan.id) + '"' + (scan.id === afterId ? " selected" : "") + ">" + escapeHtml(scan.scan_date) + "</option>";
      }).join("") +
      "</select></div></div>" +
      '<div class="compare-toggle" role="group" aria-label="Photo angle">' +
      '<button class="btn-tracker-line" type="button" data-compare-pose="front" data-compare-kind="' + kind + '" aria-pressed="' + (pose === "front" ? "true" : "false") + '">Front</button>' +
      '<button class="btn-tracker-line" type="button" data-compare-pose="side" data-compare-kind="' + kind + '" aria-pressed="' + (pose === "side" ? "true" : "false") + '">Side</button>' +
      "</div>" +
      '<div class="compare-photos">' +
      "<figure><figcaption>" + escapeHtml(before.scan_date) + "</figcaption>" +
      (beforePath ? '<img data-photo-path="' + escapeHtml(beforePath) + '" alt="Before ' + pose + ' photo">' : '<p class="empty-state">No ' + pose + " photo</p>") +
      "</figure>" +
      "<figure><figcaption>" + escapeHtml(after.scan_date) + "</figcaption>" +
      (afterPath ? '<img data-photo-path="' + escapeHtml(afterPath) + '" alt="After ' + pose + ' photo">' : '<p class="empty-state">No ' + pose + " photo</p>") +
      "</figure></div>";
    await hydrateSignedImages(el);
  }

  function scanPayloadFrom(prefix, userId) {
    function val(id) {
      var el = $(prefix + id);
      if (!el || el.value === "") return null;
      return num(el.value, null);
    }
    var height = state.selectedClient && prefix === "coach-scan-"
      ? num(state.selectedClient.height_in, 0)
      : num($("profile-height").value || (state.profile && state.profile.height_in), 0);
    var weight = val("weight");
    var bmi = val("bmi");
    if (!bmi && weight && height) bmi = bmiFrom(weight, height);
    return {
      user_id: userId,
      scan_date: $(prefix + "date").value || todayISO(),
      scan_source: $(prefix + "source").value,
      weight_lbs: weight,
      body_fat_pct: val("bf"),
      muscle_mass_lbs: val("muscle"),
      bmi: bmi,
      water_pct: prefix === "scan-" ? val("water") : null,
      visceral_fat: prefix === "scan-" ? val("visceral") : null,
      metabolic_age: prefix === "scan-" ? val("metage") : null,
      neck_in: val("neck"),
      chest_in: val("chest"),
      waist_in: val("waist"),
      hips_in: val("hips"),
      right_arm_in: prefix === "scan-" ? val("rarm") : null,
      left_arm_in: prefix === "scan-" ? val("larm") : null,
      right_thigh_in: prefix === "scan-" ? val("rthigh") : null,
      left_thigh_in: prefix === "scan-" ? val("lthigh") : null,
      notes: $(prefix + "notes").value || ""
    };
  }

  async function refreshScans() {
    state.scans = await loadScans(state.user.id);
    await renderScanSummary(state.scans, "scan-stats", "scan-chart", "scan-history", true, "scan-compare", "client");
  }

  async function loadClients() {
    var res = await sb.from("tracker_profiles").select("*").order("full_name", { ascending: true });
    if (res.error) throw res.error;
    state.clients = (res.data || []).filter(function (row) {
      return row.user_id !== COACH_ID;
    });
    renderClients();
  }

  function renderClients() {
    var q = ($("client-search").value || "").trim().toLowerCase();
    var list = state.clients.filter(function (client) {
      var hay = ((client.full_name || "") + " " + (client.email || "")).toLowerCase();
      return !q || hay.indexOf(q) !== -1;
    });
    if (!list.length) {
      $("client-list").innerHTML = '<p class="empty-state">No clients match that search yet.</p>';
      return;
    }
    $("client-list").innerHTML = list
      .map(function (client) {
        var selected = state.selectedClient && state.selectedClient.user_id === client.user_id;
        return (
          '<button class="client-card' +
          (selected ? " is-selected" : "") +
          '" type="button" data-client-id="' +
          escapeHtml(client.user_id) +
          '"><strong>' +
          escapeHtml(client.full_name || "Client") +
          "</strong><div class=\"muted\">" +
          escapeHtml(client.email || "") +
          "</div></button>"
        );
      })
      .join("");
  }

  async function openClient(userId) {
    var client = state.clients.find(function (row) {
      return row.user_id === userId;
    });
    if (!client) return;
    state.selectedClient = client;
    renderClients();
    $("coach-detail").hidden = false;
    $("coach-client-name").textContent = client.full_name || "Client";
    $("coach-client-email").textContent = client.email || "";
    $("coach-cal").value = client.daily_calories;
    $("coach-protein").value = client.daily_protein_g;
    $("coach-carbs").value = client.daily_carbs_g;
    $("coach-fat").value = client.daily_fat_g;
    $("coach-goal-note").value = client.goal_note || "";
    $("coach-log-date").value = state.coachDate;
    await refreshCoachFood();
    var scans = await loadScans(userId);
    await renderScanSummary(scans, "coach-scan-stats", "coach-scan-chart", "coach-scan-history", false, "coach-scan-compare", "coach");
  }

  async function refreshCoachFood() {
    if (!state.selectedClient) return;
    var dayRes = await sb
      .from("food_logs")
      .select("*")
      .eq("user_id", state.selectedClient.user_id)
      .eq("log_date", state.coachDate)
      .order("created_at", { ascending: true });
    if (dayRes.error) throw dayRes.error;
    var rows = dayRes.data || [];
    $("coach-food-log").innerHTML = MEALS.map(function (meal) {
      var mealRows = rows.filter(function (row) {
        return row.meal_type === meal;
      });
      var t = totalsFor(mealRows);
      var body = mealRows.length
        ? mealRows
            .map(function (row) {
              return (
                '<div class="log-item"><div><strong>' +
                escapeHtml(row.food_name) +
                '</strong><div class="log-macros">' +
                round1(num(row.calories, 0)) +
                " cal · P " +
                loggedMacro(row.protein_g) +
                "</div></div></div>"
              );
            })
            .join("")
        : '<p class="empty-state">Nothing logged.</p>';
      return (
        '<article class="meal-card"><div class="meal-head"><h3>' +
        MEAL_LABELS[meal] +
        "</h3><span>" +
        round1(t.cal) +
        " cal</span></div>" +
        body +
        "</article>"
      );
    }).join("");

    var start = shiftDate(state.coachDate, -6);
    var weekRes = await sb
      .from("food_logs")
      .select("log_date, calories, protein_g, carbs_g, fat_g")
      .eq("user_id", state.selectedClient.user_id)
      .gte("log_date", start)
      .lte("log_date", state.coachDate);
    if (weekRes.error) throw weekRes.error;
    var byDay = {};
    (weekRes.data || []).forEach(function (row) {
      if (!byDay[row.log_date]) byDay[row.log_date] = [];
      byDay[row.log_date].push(row);
    });
    var days = [];
    for (var i = 0; i < 7; i++) days.push(shiftDate(start, i));
    $("coach-week-summary").innerHTML =
      '<table class="week-table"><thead><tr><th>Date</th><th>Cal</th><th>P</th><th>C</th><th>F</th></tr></thead><tbody>' +
      days
        .map(function (day) {
          var t = totalsFor(byDay[day] || []);
          return (
            "<tr><td>" +
            day +
            "</td><td>" +
            round1(t.cal) +
            "</td><td>" +
            round1(t.p) +
            "</td><td>" +
            round1(t.c) +
            "</td><td>" +
            round1(t.f) +
            "</td></tr>"
          );
        })
        .join("") +
      "</tbody></table>";
  }

  async function afterAuth(session, fullName) {
    state.user = session.user;
    await upsertProfile(state.user, fullName);
    await loadProfile();
    $("log-date").value = state.selectedDate;
    $("scan-date").value = todayISO();
    $("coach-log-date").value = state.coachDate;
    $("coach-scan-date").value = todayISO();
    await loadFoods();
    await refreshScans();
    if (isCoach()) await loadClients();
    showApp();
    selectTab("food");
  }

  async function handleSession(session) {
    if (state.recovery) {
      showRecovery();
      return;
    }
    if (!session) {
      state.user = null;
      showAuth();
      return;
    }
    try {
      await afterAuth(session);
    } catch (err) {
      banner(friendlyError(err), "error");
      showApp();
    }
  }

  function nutrientValue(nutriments, servingKey, hundredKey) {
    if (!nutriments) return { value: 0, per: "100g" };
    if (nutriments[servingKey] != null && nutriments[servingKey] !== "") {
      return { value: num(nutriments[servingKey], 0), per: "serving" };
    }
    return { value: num(nutriments[hundredKey], 0), per: "100g" };
  }

  function setBarcodeNote(message, show) {
    var note = $("barcode-fill-note");
    note.hidden = !show;
    note.textContent = message || "";
  }

  async function stopScanner() {
    var scanner = state.scanner;
    state.scanner = null;
    if (!scanner) return;
    try {
      if (scanner.isScanning) await scanner.stop();
    } catch (err) {
      /* Camera may already be closed. */
    }
    try {
      scanner.clear();
    } catch (err) {
      /* Reader node may already be empty. */
    }
  }

  async function closeScanner() {
    $("scanner-modal").hidden = true;
    await stopScanner();
    state.scannerBusy = false;
  }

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

  function bind() {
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

    $("food-search").addEventListener("input", renderLibrary);
    $("food-library").addEventListener("click", function (event) {
      var btn = event.target.closest("[data-food-index]");
      if (!btn) return;
      state.selectedFood = FOODS[Number(btn.getAttribute("data-food-index"))];
      renderLibrary();
    });
    $("mult-row").addEventListener("click", function (event) {
      var btn = event.target.closest("[data-mult]");
      if (!btn) return;
      state.multiplier = num(btn.getAttribute("data-mult"), 1);
      $("custom-mult").value = state.multiplier;
      Array.prototype.forEach.call($("mult-row").querySelectorAll(".mult-btn"), function (el) {
        el.setAttribute("aria-pressed", el === btn ? "true" : "false");
      });
    });
    $("custom-mult").addEventListener("input", function () {
      state.multiplier = currentMultiplier();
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
        $("scan-source").value = "manual";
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
