# RENT RECEIPT APPLICATION - FORM CONTROLS DOCUMENTATION

## Project Information

- **Project Name:** Rent Receipt Generator
- **Lab:** Graded Lab 02
- **Course:** Web Programming
- **Date Created:** October 20, 2025
- **Technologies:** HTML5, CSS3, JavaScript (Basic Alerts)

## Form Controls Specification

### Form Layout

- Two-column grid layout
- Monospace font throughout
- Simple black border inputs
- Minimalist styling

### JavaScript Functionality

- Simple button click alerts only
- All other functionality commented out for Lab 3
- Each button shows its name when clicked

### Left Column Fields

1. **Tenant name**

   - **Type:** text
   - **Required:** Yes
   - **Default:** Empty
   - **Validation:** Basic text input

2. **Email**

   - **Type:** email
   - **Required:** Yes
   - **Default:** Empty
   - **Placeholder:** "tenant@email.com"
   - **Validation:** Valid email format

3. **Property / Address**

   - **Type:** text
   - **Required:** Yes
   - **Default:** Empty
   - **Validation:** Basic text input

4. **Amount (USD)**

   - **Type:** text
   - **Required:** Yes
   - **Default:** Empty
   - **Validation:** Currency format

5. **Rent Period From**

   - **Type:** text
   - **Required:** Yes
   - **Default:** Empty
   - **Placeholder:** "mm/dd/yyyy"
   - **Format:** Date string

6. **Payment method**
   - **Type:** select
   - **Required:** Yes
   - **Default:** "Online"
   - **Options:** ["Online"]

---

### Right Column Fields

1. **Landlord name**

   - **Type:** text
   - **Required:** Yes
   - **Default:** Empty
   - **Validation:** Basic text input

2. **Phone**

   - **Type:** text
   - **Required:** Yes
   - **Default:** Empty
   - **Placeholder:** "+1 (**_) _**-\_\_\_\_"
   - **Format:** Phone number string

3. **Unit**
   - **Type:** text
   - **Required:** No
   - **Default:** Empty
   - **Validation:** Basic text input

- **Field ID:** `unitNumber`
- **Field Name:** `unitNumber`
- **Data Type:** Text
- **Input Type:** `text`
- **Required:** No (optional)
- **Maximum Length:** 20 characters
- **Pattern Validation:** None
- **Placeholder:** "e.g., Apt 4B, Unit 101"
- **Default Value:** None (empty)
- **Purpose:** Store apartment/unit identifier if applicable

---

4. **Payment date**

   - **Type:** text
   - **Required:** Yes
   - **Default:** Empty
   - **Placeholder:** "mm/dd/yyyy"
   - **Format:** Date string

5. **To (Period End)**

   - **Type:** text
   - **Required:** Yes
   - **Default:** Empty
   - **Placeholder:** "mm/dd/yyyy"
   - **Format:** Date string

6. **Receipt ID**
   - **Type:** text
   - **Required:** Yes
   - **Default:** "RCPT-001"
   - **Format:** Fixed format string
   - **State:** Read-only, gray background

- **Field ID:** `paymentDate`
- **Field Name:** `paymentDate`
- **Data Type:** Date
- **Input Type:** `date`
- **Required:** Yes
- **Default Value:** Current date (set via JavaScript)
- **Purpose:** Record the date payment was made
- **Display Format:** Long date format (e.g., "October 17, 2025")

---

### Full Width Fields

1. **Notes**

   - **Type:** text
   - **Required:** No
   - **Default:** Empty
   - **Validation:** Basic text input

2. **Signature**
   - **Type:** text
   - **Required:** Yes
   - **Default:** Empty
   - **Placeholder:** "Digital/Typed Signature"
   - **Validation:** Basic text input

- **Field ID:** `landlordName`
- **Field Name:** `landlordName`
- **Data Type:** Text
- **Input Type:** `text`
- **Required:** Yes
- **Maximum Length:** 100 characters
- **Pattern Validation:** None (allows company names)
- **Placeholder:** "Enter landlord or company name"
- **Default Value:** None (empty)
- **Purpose:** Store the name of the person or entity receiving payment

---

### Buttons

1. **GENERATE RECEIPT**

   - **Type:** button
   - **Style:** Black background, white text
   - **Icon:** 📄
   - **Action:** Shows alert with button name

2. **PRINT**

   - **Type:** button
   - **Style:** White background, black border
   - **Icon:** 🖨️
   - **Action:** Shows alert with button name

3. **SAVE**
   - **Type:** button
   - **Style:** White background, black border
   - **Icon:** 💾
   - **Action:** Shows alert with button name

### Additional UI Elements

1. **Saved Receipts Section**
   - Simple heading "Saved Receipts"
   - Empty container with black border
   - Minimum height: 50px

### 1. Generate Receipt Button

- **Button ID:** `generateBtn`
- **Button Type:** `button` (not submit)
- **Button Text:** "Generate Receipt"
- **Icon:** Material Icons - `receipt`
- **CSS Classes:** `btn`, `btn-primary`
- **Functionality:**
  - Displays alert "Generate Receipt" when clicked
  - Validates all required form fields
  - Populates receipt preview with form data
  - Displays hidden receipt card
  - Scrolls to show generated receipt
  - Generates random 6-digit receipt number

### 2. Print Button

- **Button ID:** `printBtn`
- **Button Type:** `button` (not submit)
- **Button Text:** "Print"
- **Icon:** Material Icons - `print`
- **CSS Classes:** `btn`, `btn-secondary`
- **Functionality:**
  - Displays alert "Print" when clicked
  - Checks if receipt has been generated
  - Triggers browser print dialog
  - Uses print-specific CSS to hide form panel

---

## Receipt Display Fields

All receipt display fields are read-only and populated via JavaScript:

### Receipt Header

- **Receipt Number:** Auto-generated 6-digit number (format: 001234)

### Receipt Body

1. **Date:** Formatted from `paymentDate` input (Long date format)
2. **Tenant Name:** From `tenantName` input
3. **Property Address:** From `propertyAddress` input
4. **Unit Number:** From `unitNumber` input (displays "N/A" if empty)
5. **Amount Paid:** From `rentAmount` input (Currency format: $1,234.56)
6. **Payment Method:** From `paymentMethod` selection
7. **Received By:** From `landlordName` input
8. **Notes:** From `notes` textarea (hidden if empty)

---

## Validation Rules

### Client-Side Validation

1. **HTML5 Required Attribute:** Applied to mandatory fields
2. **Pattern Matching:** Tenant name must contain only letters and spaces
3. **Number Constraints:** Rent amount must be between 0 and 999999.99
4. **Length Limits:** All text fields have maximum length restrictions
5. **Type Validation:** Date picker ensures valid date format
6. **Selection Required:** Payment method must be selected from dropdown

### JavaScript Validation

1. **Form Validity Check:** Uses `form.checkValidity()` before generation
2. **Error Display:** Shows browser's built-in validation messages
3. **Visual Feedback:** Adds error class and shake animation for invalid fields
4. **Receipt Check:** Ensures receipt is generated before printing

---

## Accessibility Features

1. **Semantic HTML:** Proper use of `<label>`, `<input>`, `<button>` elements
2. **ARIA Attributes:** `aria-live="polite"` on preview panel for screen readers
3. **Keyboard Navigation:** All form controls are keyboard accessible
4. **Focus Indicators:** Custom outline styles for focused elements
5. **Form Labels:** All inputs have associated labels with descriptive icons

---

## Responsive Behavior

### Desktop (> 1024px)

- Two-column layout (form | preview)
- Sticky preview panel
- Full animations and transitions

### Tablet (768px - 1024px)

- Single-column layout
- Preview below form
- Maintained animations

### Mobile (< 768px)

- Single-column layout
- Reduced padding and font sizes
- Stacked buttons
- Simplified animations

### Small Mobile (< 480px)

- Compact spacing
- Smaller typography
- Touch-friendly button sizes

---

## Default Styles & Theming

### Color Scheme

- **Primary Color:** #000000 (Black)
- **Secondary Color:** #333333 (Dark Gray)
- **Background:** #f5f5f5 (Light Gray)
- **White:** #ffffff
- **Border:** #cccccc (Medium Gray)

### Typography

- **Headings:** 'Special Elite' (Google Font - Typewriter style)
- **Body Text:** 'Courier Prime' (Google Font - Monospace)
- **Fallback:** 'Courier New', monospace

### Icons

- **Library:** Material Icons (Google)
- **Usage:** Form labels and buttons

---

## Animation & Transitions

### Page Load

- **Container:** 0.6s fade-in from bottom
- **Form Panel:** 0.6s slide from left
- **Preview Panel:** 0.6s slide from right
- **Form Groups:** Staggered fade-in (0.1s delay each)

### Interactions

- **Button Hover:** Color inversion with ripple effect (0.3s)
- **Input Focus:** Border color change and shadow (0.3s)
- **Receipt Display:** Typewriter animation for header (1s)
- **Receipt Rows:** Staggered fade from left (0.1s delay each)

### Print

- **Hide:** Form panel hidden
- **Show:** Receipt card visible and centered
- **Remove:** Box shadows and borders simplified

---

## JavaScript Functionality Summary

### Event Listeners

1. **DOMContentLoaded:** Initializes application
2. **Generate Button Click:** Validates and populates receipt
3. **Print Button Click:** Triggers print dialog
4. **Input Invalid:** Adds error styling
5. **Input Change:** Removes error styling

### Helper Functions

1. **populateReceipt():** Transfers form data to receipt display
2. **Date Formatting:** Converts date input to readable format
3. **Currency Formatting:** Adds $ symbol and comma separators
4. **Receipt Number Generation:** Creates random 6-digit number
5. **Notes Visibility:** Shows/hides notes section based on content

---

## Browser Compatibility

### Supported Browsers

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Required Features

- HTML5 Form Validation
- CSS Grid & Flexbox
- CSS Custom Properties (Variables)
- CSS Animations & Transitions
- JavaScript ES6 (const, let, arrow functions)
- Material Icons & Google Fonts (requires internet)

---

## File Structure

```
/Graded Lab 02/
├── index.html          (Main HTML structure)
├── styles.css          (All CSS styling)
├── script.js           (JavaScript functionality)
├── FORM_DOCUMENTATION.md (This file)
└── Assets/             (Empty - for future images)
```

---

## Testing Checklist

### Functionality

- [ ] All required fields show validation errors when empty
- [ ] Form accepts valid data in all fields
- [ ] Generate button creates receipt preview
- [ ] Generate button shows alert "Generate Receipt"
- [ ] Print button shows alert "Print"
- [ ] Print button opens print dialog
- [ ] Receipt displays all form data correctly
- [ ] Amount formats as currency
- [ ] Date formats as long date
- [ ] Notes section hides when empty
- [ ] Receipt number generates randomly

### Visual/UI

- [ ] Page loads with smooth animations
- [ ] Form fields have hover effects
- [ ] Buttons have ripple animation
- [ ] Receipt card has typewriter effect
- [ ] Responsive layout works on mobile
- [ ] Print preview shows only receipt
- [ ] Icons display correctly
- [ ] Fonts load from Google Fonts

### Accessibility

- [ ] All inputs have labels
- [ ] Keyboard navigation works
- [ ] Focus indicators visible
- [ ] Form validation messages clear
- [ ] Semantic HTML structure correct

---

## Future Enhancements (Not in Current Scope)

1. Save receipt to PDF
2. Email receipt functionality
3. Receipt history storage (localStorage)
4. Multiple receipt templates
5. Digital signature capture
6. Receipt editing capability
7. Currency selection (USD, EUR, etc.)
8. Multi-language support

---

## Notes for Developers

- All form validation uses HTML5 native validation
- JavaScript only handles display logic and alerts
- CSS animations use hardware acceleration (transform, opacity)
- Print styles ensure clean receipt output
- Receipt number is random and not stored (will change on each generation)
- No backend/server required - fully client-side application

---

**Document Version:** 1.0  
**Last Updated:** October 17, 2025  
**Author:** Web Programming Lab Student
