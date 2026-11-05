(async () => {
    // Get current user's language
    const currentUser = await ZDK.Apps.CRM.Users.fetchById($Crm.user.id);

    const currentLanguageCode = String(
        currentUser?.language
    ).toLowerCase().split(/[-_]/)[0];

    const localizedMessages = {
        en: {
            addNotesLabel: "Add Notes",
            dialogTitle: "Add Notes to Selected Records",
            saveButton: "Save",
            cancelButton: "Cancel",
            loadingMessage: "Adding notes to selected records...",
            successMessage: "Notes have been successfully added to the selected records.",
            errorMessage: "An error occurred while adding notes.",
            permissionErrorMessage: "You do not have permission to add notes.",
            noRecordsMessage: "Please select at least one record.",
            emptyNotesMessage: "Notes were not added because the notes content is empty."
        },
        ja: {
            addNotesLabel: "メモを追加",
            dialogTitle: "選択したレコードにメモを追加",
            saveButton: "保存",
            cancelButton: "キャンセル",
            loadingMessage: "選択したレコードにメモを追加しています...",
            successMessage: "選択したレコードにメモを追加しました。",
            errorMessage: "メモの追加中にエラーが発生しました。",
            permissionErrorMessage: "メモを追加する権限がありません。",
            noRecordsMessage: "少なくとも1件のレコードを選択してください。",
            emptyNotesMessage: "メモの内容が空のため、メモは追加されませんでした。"
        }
    };

    const messages = localizedMessages[currentLanguageCode] || localizedMessages.en;

    const currentModuleApiName = context.module.api_name;

    const selectedRecordIds = [
        ...new Set(
            (context.records || [])
                .map(record => record.id)
                .filter(Boolean)
                .map(String)
        )
    ];

    if (!selectedRecordIds.length) {
        ZDK.Client.showMessage(messages.noRecordsMessage, {
            type: "error"
        });
        return;
    }

    const noteInputResponse = ZDK.Client.getInput(
        [{ type: "textarea", label: messages.addNotesLabel }],
        messages.dialogTitle,
        messages.saveButton,
        messages.cancelButton
    );

    if (!noteInputResponse) return;

    const noteContent = noteInputResponse[0];

    if (!noteContent || !String(noteContent).trim()) {
        ZDK.Client.showMessage(messages.emptyNotesMessage, {
            type: "error"
        });
        return;
    }

    const notesPerBatch = 100;

    ZDK.Client.showLoader({
        type: "page",
        template: "spinner",
        message: messages.loadingMessage
    });

    let resultMessage = messages.successMessage;
    let resultMessageType = "success";

    const createNotes = async (notesBatch) => {
        const createResponse = await ZDK.Apps.CRM.Notes.create(notesBatch);

        if (createResponse.status_code === 403) {
            resultMessage = messages.permissionErrorMessage;
            resultMessageType = "error";
            return false;
        }

        return true;
    };

    try {
        let notesBatch = [];

        for (const selectedRecordId of selectedRecordIds) {
            const noteRecord = new ZDK.Apps.CRM.Notes.Models.Notes();

            noteRecord.Note_Content = noteContent;
            noteRecord.Parent_Id = {
                id: selectedRecordId,
                module: {
                    api_name: currentModuleApiName
                }
            };

            notesBatch.push(noteRecord);

            if (notesBatch.length === notesPerBatch) {
                const isCreated = await createNotes(notesBatch);

                if (!isCreated) {
                    break;
                }

                notesBatch = [];
            }
        }

        if (notesBatch.length > 0 && resultMessageType !== "error") {
            await createNotes(notesBatch);
        }

    } catch (error) {
        resultMessage = messages.errorMessage;
        resultMessageType = "error";
    } finally {
        ZDK.Client.hideLoader();
    }

    ZDK.Client.showMessage(resultMessage, {
        type: resultMessageType
    });

})();