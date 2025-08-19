this.formOnLoad = function (executionContext) {
  var formContext = executionContext.getFormContext();
  formContext.ui.setFormNotification(
    "Hello World V9!",
    "INFO",
    "IDUnique200123"
  );
  if (formContext.getAttribute("fax").getValue() == null) {
    formContext.getAttribute("fax").setValue("123-4567");
    formContext.getControl("fax").addNotification({
      messages: ["Fax number is recommended"],
      notificationLevel: "RECOMMENDATION",
      uniqueId: "IdUnique2209",
    });
  }
};

this.AddressStreet3Hide = function (executionContext) {
  var formContext = executionContext.getFormContext();
  if (formContext.getAttribute("address1_line2").getValue() == null) {
    formContext
      .getControl("address1_composite_compositionLinkControl_address1_line3")
      .setVisible(false);
  }
  formContext
    .getControl("address1_composite_compositionLinkControl_address1_line3")
    .setVisible(true);
};

this.ButtonPress = function (primaryControl) {
  var formContext = primaryControl;
  console.log("formcontext", formContext);
  Xrm.Navigation.openAlertDialog({
    text: "Click!",
    confirmButtonLabel: "Button Label",
    title: "Dialog Box For ".concat(
      formContext.getAttribute("name").getValue()
    ),
  }).then(function (success) {
    Xrm.Navigation.openConfirmDialog({ text: "You have clicked !" });
  });

  formContext.getControl("name").setLabel("name");
};
