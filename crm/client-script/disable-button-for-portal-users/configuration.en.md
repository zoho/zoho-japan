[![ja](https://img.shields.io/badge/lang-ja-red.svg)](configuration.ja.md)

# Disable Button for Portal Users.

## Client Script creation.
1. [Create a Client Script](/common/crm/client-script/how-to-work.en.md) in CRM with below details.
    - `Name`: Disable Button for Portal Users
    - `Category`: Module
    - `Page`: Detail
    - `Module`: `Quotes` (or the module where the buttons are used)
    - `Layout`: `Standard` (select the layout used by your module)
    - `Type`: Page Event
    - `Event`: On Load

2. Add [this code](script.js) to the script editor and save the same.

> **NOTE** : The script looks up the buttons by their labels and the field by its API name. The label and field names used in the script must match the ones in your module. Follow the steps below to confirm them and update the script if needed.

### How to identify the field API name.
1. Go to `CRM Setup > Customization > Modules and Fields`.
2. Select the module for which the script is being configured (for example, `Quotes`).
3. Click on the `Status` field to open the field properties.
4. Copy the `Field API Name` displayed in the field properties.

### How to confirm the button labels.
1. Open a record of the module on the Detail page.
2. Note the exact label of the **Approve Record** and **Reject Record** buttons.
3. The labels must match the values used in the script. If they differ, update them as described below.

### How to update the script.
1. Open [script.js](script.js) and update the following values if needed:
    - `statusFieldApiName` → the `Status` field API name of your module.
    - `approveButtonLabelName` → the exact label of the approve button.
    - `rejectButtonLabelName` → the exact label of the reject button.
2. The `$Crm.user.type == 'Client Portal User'` check should remain unchanged.

### Behaviour Reference

| Status value | Approve button | Reject button |
|--------------|----------------|---------------|
| Approved or Rejected | Disabled | Disabled |
| Not yet Approved or Rejected | Enabled | Enabled |
