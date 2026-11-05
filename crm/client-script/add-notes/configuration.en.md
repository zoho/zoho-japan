[![en](https://img.shields.io/badge/lang-en-blue.svg)](configuration.en.md)
[![ja](https://img.shields.io/badge/lang-ja-red.svg)](configuration.ja.md)

1. Go to `Setup > Module` and select the desired module.
![](media/step-1-en.png)

2. Select the desired module you want to add the note button to.
![](media/step-2-en.png)

3. Go to `Buttons` and click the **"Create New button"**.
![](media/step-3-en.png)

4. Fill in the button details:
![](media/step-4-en.png)
    - **Button Name**
        - Specify the name of the button to be displayed (e.g. `Add Note to All Records`).
    - **Define Action**
        - Choose **Client Script** — runs a client script when the button is pressed.
    - **Select Page**
        - Choose **List** — shows the button in the list view.
    - **Select Position**
        - Choose **Mass Action Menu** — the button will appear when records are selected.
    - **Select Profile(s)**
        - The button will be displayed only for the selected profiles.

5. Now, click **"Create"** in **"Configure the Client Script"**. Paste the following [code](script.js) into the editor and press **"Add"** to save it.
![](media/step-5.png)

6. Now, go to the respective module and click the **Add Notes** button (or the name you assigned to the button in your case).
![](media/step-6-en.png)

7. A popup like the one below will open. Enter the notes and click **Save**. The notes will be added to all selected records.
![](media/step-7-en.png)
