/* ============================================================
   ILMORA Auth — functional client-side account system
   Storage: localStorage (per-browser). Accounts persist across
   visits on the same device. Passwords are hashed with SHA-256.
   For cross-device accounts later, swap to Firebase/Supabase.
   ============================================================ */
(function () {
  const USERS_KEY = "ilmora_users";
  const SESSION_KEY = "ilmora_session";

  async function sha256(text) {
    const data = new TextEncoder().encode(text);
    const buf = await crypto.subtle.digest("SHA-256", data);
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
  }

  function getUsers() {
    try { return JSON.parse(localStorage.getItem(USERS_KEY) || "[]"); }
    catch { return []; }
  }
  function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  window.Auth = {
    /* Register a new account. Returns {ok, error} */
    async register({ name, email, phone, qualification, password }) {
      email = (email || "").trim().toLowerCase();
      if (!name || name.trim().length < 2) return { ok: false, error: "Please enter your full name." };
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: "Please enter a valid email address." };
      if ((phone || "").replace(/\D/g, "").length < 8) return { ok: false, error: "Please enter a valid phone number." };
      if (!password || password.length < 8) return { ok: false, error: "Password must be at least 8 characters." };

      const users = getUsers();
      if (users.some(u => u.email === email)) {
        return { ok: false, error: "An account with this email already exists. Please login instead." };
      }
      const hash = await sha256(password);
      users.push({
        name: name.trim(),
        email,
        phone: (phone || "").trim(),
        qualification: qualification || "",
        hash,
        created: new Date().toISOString(),
      });
      saveUsers(users);
      // auto sign-in after registration
      this._setSession({ email, name: name.trim() });
      return { ok: true };
    },

    /* Login. Returns {ok, error, user} */
    async login(email, password) {
      email = (email || "").trim().toLowerCase();
      const users = getUsers();
      const user = users.find(u => u.email === email);
      if (!user) return { ok: false, error: "No account found with this email. Please register first." };
      const hash = await sha256(password || "");
      if (hash !== user.hash) return { ok: false, error: "Incorrect password. Please try again." };
      this._setSession({ email: user.email, name: user.name });
      return { ok: true, user: { name: user.name, email: user.email } };
    },

    _setSession(session) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    },

    /* Get current signed-in user or null */
    currentUser() {
      try { return JSON.parse(localStorage.getItem(SESSION_KEY) || "null"); }
      catch { return null; }
    },

    logout() {
      localStorage.removeItem(SESSION_KEY);
    },

    /* Save an enquiry against the signed-in user */
    saveEnquiry(data) {
      const user = this.currentUser();
      if (!user) return false;
      const key = "ilmora_enquiries_" + user.email;
      let list = [];
      try { list = JSON.parse(localStorage.getItem(key) || "[]"); } catch {}
      list.unshift({ ...data, date: new Date().toISOString() });
      localStorage.setItem(key, JSON.stringify(list.slice(0, 20)));
      return true;
    },

    getEnquiries() {
      const user = this.currentUser();
      if (!user) return [];
      try { return JSON.parse(localStorage.getItem("ilmora_enquiries_" + user.email) || "[]"); }
      catch { return []; }
    },
  };
})();
