if ($Crm.user.type == 'Client Portal User') {
    // Based on the Status field API name, update the value of the below variable
    var statusFieldApiName = "Status";
    // Based on the button label names, update the value of the below variables
    var approveButtonLabelName = "Approve Record";
    var rejectButtonLabelName = "Reject Record";
    var value = ZDK.Page.getField(statusFieldApiName).getValue();
    if (value != null) {
        ZDK.Page.getButtons().forEach(button => {
            var labelName = button.getLabel();
            if (labelName == approveButtonLabelName || labelName == rejectButtonLabelName) {
                button.disable();
            }
        });
    }
}