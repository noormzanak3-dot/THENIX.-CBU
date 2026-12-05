document.addEventListener("DOMContentLoaded", function () {

  // ==========================================
  // 1. WEBSITE PASSWORD PROTECTION
  // ==========================================

  const correctPassword = "test1234";
  const gate = document.getElementById("accessGate");
  const accessForm = document.getElementById("accessForm");
  const passwordInput = document.getElementById("accessPassword");
  const accessError = document.getElementById("accessError");

  function unlockWebsite() {
    if (gate) {
      gate.classList.add("hidden");
    }

    document.body.classList.remove("locked");
    sessionStorage.setItem("thenixCbuAccess", "unlocked");
  }

  if (sessionStorage.getItem("thenixCbuAccess") === "unlocked") {
    unlockWebsite();
  }

  if (accessForm) {
    accessForm.addEventListener("submit", function (event) {
      event.preventDefault();

      if (passwordInput && passwordInput.value === correctPassword) {
        if (accessError) {
          accessError.textContent = "";
        }

        unlockWebsite();
      } else {
        if (accessError) {
          accessError.textContent = "Incorrect password. Please try again.";
        }

        if (passwordInput) {
          passwordInput.value = "";
          passwordInput.focus();
        }
      }
    });
  }


  // ==========================================
  // 2. MOBILE NAVIGATION MENU
  // ==========================================

  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".nav");

  if (menuToggle && navigation) {
    menuToggle.addEventListener("click", function () {
      navigation.classList.toggle("open");

      const isOpen = navigation.classList.contains("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navigation.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navigation.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }


  // ==========================================
  // 3. SKILLS BASED ON CALISTHENICS LEVEL
  // ==========================================

  const applicationForm = document.getElementById("applicationForm");
  const levelSelect = applicationForm
    ? applicationForm.querySelector('[name="level"]')
    : null;

  const skillChoices = document.getElementById("skillChoices");

  const skillsByLevel = {
    beginner: [
      "Basic push-ups",
      "Pull-up progression",
      "Wall handstand",
      "L-sit progression",
      "Frog stand",
      "Tuck front lever",
      "Tuck planche progression",
      "Basic core strength"
    ],

    intermediate: [
      "Freestanding handstand",
      "Handstand push-ups (HSPU)",
      "Muscle-up",
      "L-sit",
      "Front lever progression",
      "Planche progression",
      "Human flag progression",
      "Handstand balance"
    ],

    advanced: [
      "Full planche",
      "Planche push-ups",
      "Full front lever",
      "One-arm front lever progression",
      "Advanced handstand balance",
      "One-arm handstand progression",
      "Human flag",
      "Advanced handstand push-ups"
    ],

    "not sure yet": [
      "Handstand",
      "Muscle-up",
      "Front lever",
      "Planche",
      "Human flag",
      "L-sit",
      "Handstand push-ups",
      "General strength and skills"
    ]
  };

  function updateSkillChoices() {
    if (!levelSelect || !skillChoices) return;

    const selectedLevel = levelSelect.value.trim().toLowerCase();

    skillChoices.innerHTML = "";

    const availableSkills = skillsByLevel[selectedLevel];

    if (!availableSkills) {
      const message = document.createElement("p");
      message.textContent = "Choose your level above to see the available skills.";
      skillChoices.appendChild(message);
      return;
    }

    availableSkills.forEach(function (skill, index) {
      const label = document.createElement("label");
      const checkbox = document.createElement("input");

      checkbox.type = "checkbox";
      checkbox.name = "skills";
      checkbox.value = skill;
      checkbox.id = "skill-" + index;

      label.htmlFor = checkbox.id;
      label.appendChild(checkbox);
      label.appendChild(document.createTextNode(skill));

      skillChoices.appendChild(label);
    });
  }

  if (levelSelect && skillChoices) {
    levelSelect.addEventListener("change", updateSkillChoices);
    updateSkillChoices();
  }


  // ==========================================
  // 4. SEND INQUIRY TO PERSONAL WHATSAPP
  // ==========================================

  if (applicationForm) {
    applicationForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const formData = new FormData(applicationForm);

      const selectedSkills = Array.from(
        applicationForm.querySelectorAll(
          'input[name="skills"]:checked'
        )
      ).map(function (checkbox) {
        return checkbox.value;
      });

      const otherSkill = (formData.get("otherSkill") || "").trim();

      if (selectedSkills.length === 0 && otherSkill === "") {
        alert("Please select at least one skill or enter another skill.");
        return;
      }

      const skillsText = selectedSkills.length
        ? selectedSkills.join(", ")
        : "None selected";

      const message = [
        "THENIX CBU COACHING INQUIRY",
        "",
        "Name: " + (formData.get("name") || ""),
        "Age: " + (formData.get("age") || ""),
        "Phone: " + (formData.get("phone") || ""),
        "CBU Student Status: " + (formData.get("studentStatus") || ""),
        "",
        "Selected Coaching Package: " + (formData.get("package") || ""),
        "Calisthenics Level: " + (formData.get("level") || ""),
        "Selected Skills: " + skillsText,
        "Other Skill: " + (otherSkill || "Not specified"),
        "",
        "Main Goal: " + (formData.get("goal") || ""),
        "Preferred Coaching Mode: " + (formData.get("mode") || ""),
        "",
        "Additional Information:",
        (formData.get("details") || "None provided")
      ];

      const whatsappNumber = "260953779241";

      const whatsappURL =
        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        encodeURIComponent(message.join("\n"));

      window.open(whatsappURL, "_blank", "noopener,noreferrer");
    });
  }

});
