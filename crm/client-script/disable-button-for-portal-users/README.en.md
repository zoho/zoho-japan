[![ja](https://img.shields.io/badge/lang-ja-red.svg)](README.md)

# Disable Button for Portal Users.

This client script disables the **Approve Record** and **Reject Record** buttons for Portal Users when the record has already been Approved or Rejected, based on its `Status` field.

The example below uses the Quotes module, but the same approach can be used for any CRM module that has a `Status` field and these buttons.

- Record already **Approved** or **Rejected** → **Approve Record** and **Reject Record** are disabled.
- Record not yet Approved or Rejected (`Status` is empty) → **Approve Record** and **Reject Record** are enabled.

# Features

- Disables both buttons for Portal Users once the record has been Approved or Rejected.
- Enables both buttons while the record has not yet been Approved or Rejected.
- Can be reused for other CRM modules by updating the module, field, and button labels.

# Screenshot

### Portal User View

When the record has not been Approved or Rejected, the Approve Record and Reject Record buttons are enabled.

![Screen 1](media/Screen-1.png)

When the record is already Approved (or Rejected), the Approve Record and Reject Record buttons are disabled.

![Screen 2](media/Screen-2.png)

> **NOTE** : The **Approve Record** and **Reject Record** buttons are shared only with Portal Users.

# Related Links

For setup and configuration instructions, see [configuration.en.md](configuration.en.md).
