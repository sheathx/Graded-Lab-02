# RENT RECEIPT APPLICATION - FORM CONTROLS DOCUMENTATION

## Project Information

- **Project Name:** Rent Receipt Generator
- **Lab:** Graded Lab 02
- **Course:** Web Programming
- **Date Created:** October 18, 2025
- **Technologies:** HTML5, CSS3, JavaScript (Basic Alerts)

## Form Layout

- Two-column grid layout
- Monospace font throughout
- Simple black border inputs
- Minimalist styling

## JavaScript Functionality

- Simple button click alerts only
- All other functionality commented out for Lab 3
- Each button shows its name when clicked

## Form Controls Specification

### Left Column Fields

1. **Tenant name**

   - **Input Type:** text
   - **Required:** No (no validation currently implemented)
   - **Default:** Empty
   - **Style:** Full width, 1px solid black border
   - **Padding:** 5px
   - **Margin Bottom:** 15px

2. **Email**

   - **Input Type:** email
   - **Required:** No
   - **Default:** Empty
   - **Placeholder:** "tenant@email.com"
   - **Style:** Full width, 1px solid black border
   - **Validation:** Basic email format

3. **Property / Address**

   - **Input Type:** text
   - **Required:** No
   - **Default:** Empty
   - **Style:** Full width, 1px solid black border

4. **Amount (USD)**

   - **Input Type:** text
   - **Required:** No
   - **Default:** Empty
   - **Style:** Full width, 1px solid black border

5. **Rent Period From**

   - **Input Type:** text
   - **Required:** No
   - **Default:** Empty
   - **Placeholder:** "mm/dd/yyyy"
   - **Style:** Full width, 1px solid black border

6. **Payment method**
   - **Input Type:** select
   - **Required:** No
   - **Default Option:** "Online"
   - **Options Available:** ["Online"]
   - **Style:** Full width, 1px solid black border

### Right Column Fields

1. **Landlord name**

   - **Input Type:** text
   - **Required:** No
   - **Default:** Empty
   - **Style:** Full width, 1px solid black border

2. **Phone**

   - **Input Type:** text
   - **Required:** No
   - **Default:** Empty
   - **Placeholder:** "+1 (**_) _**-\_\_\_\_"
   - **Style:** Full width, 1px solid black border

3. **Unit**

   - **Input Type:** text
   - **Required:** No
   - **Default:** Empty
   - **Style:** Full width, 1px solid black border

4. **Payment date**

   - **Input Type:** text
   - **Required:** No
   - **Default:** Empty
   - **Placeholder:** "mm/dd/yyyy"
   - **Style:** Full width, 1px solid black border

5. **To**

   - **Input Type:** text
   - **Required:** No
   - **Default:** Empty
   - **Placeholder:** "mm/dd/yyyy"
   - **Style:** Full width, 1px solid black border

6. **Receipt ID**
   - **Input Type:** text
   - **Required:** No
   - **Default Value:** "RCPT-001"
   - **Style:** Full width, 1px solid black border
   - **Background:** #f5f5f5
   - **State:** readonly

### Full Width Fields

1. **Notes**

   - **Input Type:** text
   - **Required:** No
   - **Default:** Empty
   - **Style:** Full width, 1px solid black border

2. **Signature**
   - **Input Type:** text
   - **Required:** No
   - **Default:** Empty
   - **Placeholder:** "Digital/Typed Signature"
   - **Style:** Full width, 1px solid black border

### Action Buttons

1. **GENERATE RECEIPT**

   - **Type:** button
   - **Style:** Black background, white text
   - **Icon:** 📄
   - **Width:** Flex grow 1
   - **Action:** Shows alert with button name
   - **Font:** Monospace

2. **PRINT**

   - **Type:** button
   - **Style:** White background, black border
   - **Icon:** 🖨️
   - **Action:** Shows alert with button name
   - **Font:** Monospace

3. **SAVE**
   - **Type:** button
   - **Style:** White background, black border
   - **Icon:** 💾
   - **Action:** Shows alert with button name
   - **Font:** Monospace

## Notes

- No client-side validation implemented currently
- All fields are optional (no required attributes)
- Simple alert-based JavaScript functionality
- Dynamic functionality preserved in comments for Lab 3
