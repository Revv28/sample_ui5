sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("project1.controller.View1", {
        onInit() {
           
        },
        callBackend:function(){
            const oModel = this.getOwnerComponent().getModel();
            const oListBinding = oModel.bindList("/Cars");
            oListBinding.requestContexts().then(aContexts => {
            const aData = aContexts.map(oContext => oContext.getObject());
            console.log("All Company data:", aData);
            });
        }
    });
});