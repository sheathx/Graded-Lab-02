/*
================================
RENT RECEIPT APPLICATION : Graded Lab 2
================================
Name: Raheem Burgess
Student ID: 2205869
================================
*/

/* FUTURE FUNCTIONALITY DISABLED FOR LAB 3
Original JavaScript functionality is commented out below
*/

// Simple button click alerts for lab 2
document.addEventListener("DOMContentLoaded", function () {
  // Get all buttons
  const buttons = document.querySelectorAll("button");

  // Add click handler to each button
  buttons.forEach((button) => {
    button.addEventListener("click", function () {
      // Get the text content of the button (excluding the icon)
      const buttonText = this.textContent.trim();
      alert(buttonText);
    });
  });

  /* FUTURE FUNCTIONALITY STARTS HERE (commented out for lab 3)
 // document.addEventListener("DOMContentLoaded", function () {
  // Get form elements
  const form = document.getElementById("receiptForm");
  const generateBtn = document.getElementById("generateBtn");
  const printBtn = document.getElementById("printBtn");
  const receiptCard = document.getElementById("receiptCard");

  // Get form inputs
  const tenantName = document.getElementById("tenantName");
  const propertyAddress = document.getElementById("propertyAddress");
  const unitNumber = document.getElementById("unitNumber");
  const rentAmount = document.getElementById("rentAmount");
  const paymentDate = document.getElementById("paymentDate");
  const paymentMethod = document.getElementById("paymentMethod");
  const landlordName = document.getElementById("landlordName");
  const notes = document.getElementById("notes");

  // Get receipt display elements
  const displayDate = document.getElementById("displayDate");
  const displayTenant = document.getElementById("displayTenant");
  const displayAddress = document.getElementById("displayAddress");
  const displayUnit = document.getElementById("displayUnit");
  const displayAmount = document.getElementById("displayAmount");
  const displayMethod = document.getElementById("displayMethod");
  const displayLandlord = document.getElementById("displayLandlord");
  const displayNotes = document.getElementById("displayNotes");
  const notesSection = document.getElementById("notesSection");
  const receiptNumber = document.getElementById("receiptNumber");

  // Set today's date as default
  const today = new Date().toISOString().split("T")[0];
  paymentDate.value = today;

  // Generate Receipt Button Handler
  generateBtn.addEventListener("click", function () {
    // Simple alert as per requirements
    alert("Generate Receipt");

    // Validate form
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // Populate receipt with form data
    populateReceipt();

    // Show receipt card with animation
    receiptCard.classList.remove("hidden");
    receiptCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  // Print Button Handler
  printBtn.addEventListener("click", function () {
    // Simple alert as per requirements
    alert("Print");

    // Check if receipt is generated
    if (receiptCard.classList.contains("hidden")) {
      alert("Please generate a receipt first before printing.");
      return;
    }

    // Print the page
    window.print();
  });

  // Function to populate receipt
  function populateReceipt() {
    // Format date
    const date = new Date(paymentDate.value);
    const formattedDate = date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    // Format amount
    const amount = parseFloat(rentAmount.value);
    const formattedAmount =
      "$" + amount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, "$&,");

    // Generate random receipt number
    const receiptNum = Math.floor(Math.random() * 9000) + 1000;

    // Update receipt display
    displayDate.textContent = formattedDate;
    displayTenant.textContent = tenantName.value;
    displayAddress.textContent = propertyAddress.value;
    displayUnit.textContent = unitNumber.value || "N/A";
    displayAmount.textContent = formattedAmount;
    displayMethod.textContent = paymentMethod.value;
    displayLandlord.textContent = landlordName.value;
    receiptNumber.textContent = receiptNum.toString().padStart(6, "0");

    // Handle notes (optional field)
    if (notes.value.trim()) {
      displayNotes.textContent = notes.value;
      notesSection.style.display = "flex";
    } else {
      notesSection.style.display = "none";
    }
  }

  // Optional: Real-time validation feedback
  const inputs = form.querySelectorAll("input, select, textarea");
  inputs.forEach((input) => {
    input.addEventListener("invalid", function (e) {
      e.preventDefault();
      input.classList.add("error");
    });

    input.addEventListener("input", function () {
      input.classList.remove("error");
    });
  });

  // Optional: Add error styling
  const style = document.createElement("style");
  style.textContent = `
        .error {
            border-color: #ff0000 !important;
            animation: shake 0.3s;
        }
        
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }
    `;
  document.head.appendChild(style);

  // Log to console
  console.log("Rent Receipt Application Initialized");
  console.log("Form validation: Active");
  console.log("Button handlers: Registered");

  // Saved receipts UI elements
  const saveBtn = document.getElementById("saveBtn");
  const savedList = document.getElementById("savedList");

  // Get receipts from localStorage safely
  function getSavedReceipts() {
    try {
      return JSON.parse(localStorage.getItem("savedReceipts") || "[]");
    } catch (e) {
      console.error("Failed to parse saved receipts", e);
      return [];
    }
  }

  // Save current receipt to localStorage
  function saveCurrentReceipt() {
    // Ensure form valid and receipt populated
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // Populate preview (in case user didn't click generate)
    populateReceipt();

    // Build receipt object
    const newReceipt = {
      id: Date.now(),
      number: receiptNumber.textContent,
      date: displayDate.textContent,
      tenant: displayTenant.textContent,
      address: displayAddress.textContent,
      unit: displayUnit.textContent,
      amount: displayAmount.textContent,
      method: displayMethod.textContent,
      landlord: displayLandlord.textContent,
      notes: displayNotes.textContent,
    };

    const receipts = getSavedReceipts();
    receipts.unshift(newReceipt); // newest first
    try {
      localStorage.setItem("savedReceipts", JSON.stringify(receipts));
    } catch (e) {
      console.error("Failed to save receipt", e);
      alert("Unable to save receipt. Storage may be full or restricted.");
      return;
    }

    renderSavedReceipts();
    // show a quick confirmation
    saveBtn.textContent = "Saved";
    setTimeout(
      () =>
        (saveBtn.innerHTML = '<span class="material-icons">save</span> Save'),
      900
    );
  }

  // Render saved receipts list
  function renderSavedReceipts() {
    const receipts = getSavedReceipts();
    savedList.innerHTML = "";
    if (!receipts.length) {
      savedList.innerHTML = '<p class="empty">No saved receipts yet.</p>';
      return;
    }

    receipts.forEach((r) => {
      const item = document.createElement("div");
      item.className = "saved-item";
      item.dataset.id = r.id;
      item.innerHTML = `
        <div class="saved-meta">
          <strong>${r.tenant || "(no tenant)"}</strong>
          <small>${r.date} · ${r.amount}</small>
        </div>
        <div class="saved-actions">
          <button class="btn small load" data-id="${
            r.id
          }" title="Load"><span class="material-icons">visibility</span></button>
          <button class="btn small delete" data-id="${
            r.id
          }" title="Delete"><span class="material-icons">delete</span></button>
        </div>
      `;
      savedList.appendChild(item);
    });

    // Attach handlers
    savedList.querySelectorAll(".load").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = e.currentTarget.dataset.id;
        loadSavedReceipt(id);
      });
    });

    savedList.querySelectorAll(".delete").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = e.currentTarget.dataset.id;
        deleteSavedReceipt(id);
      });
    });
  }

  // Load a saved receipt into the preview
  function loadSavedReceipt(id) {
    const receipts = getSavedReceipts();
    const r = receipts.find((x) => x.id.toString() === id.toString());
    if (!r) return;

    displayDate.textContent = r.date;
    displayTenant.textContent = r.tenant;
    displayAddress.textContent = r.address;
    displayUnit.textContent = r.unit;
    displayAmount.textContent = r.amount;
    displayMethod.textContent = r.method;
    displayLandlord.textContent = r.landlord;
    if (r.notes && r.notes.trim() && r.notes !== "undefined") {
      displayNotes.textContent = r.notes;
      notesSection.style.display = "flex";
    } else {
      notesSection.style.display = "none";
    }
    receiptNumber.textContent = r.number;
    receiptCard.classList.remove("hidden");
    receiptCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  // Delete a saved receipt
  function deleteSavedReceipt(id) {
    let receipts = getSavedReceipts();
    receipts = receipts.filter((x) => x.id.toString() !== id.toString());
    localStorage.setItem("savedReceipts", JSON.stringify(receipts));
    renderSavedReceipts();
  }

  // Wire save button and initialize list
  if (saveBtn) {
    saveBtn.addEventListener("click", saveCurrentReceipt);
  }

  // renderSavedReceipts();
  // End of commented out future functionality
});

*/
});
