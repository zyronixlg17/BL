const info = {
    shipper: {
        title: "SHIPPER (Embarcador)",
        text: `
        El shipper, expedidor o cargador es la figura que realiza el envío de la mercancía.
        <br><br>
        Responsabilidades: <br><br> 
        🔹 Declarar correctamente la información de la carga.<br>
        🔹 Entregar los documentos en tiempo y forma a la naviera, agente aduanal y autoridades.<br>
        🔹 Gestionar permisos, licencias y certificados requeridos para la exportación en origen. <br>
        🔹 Cubrir costos en origen, cuando así lo establezca el Incoterm acordado.
        `
    },
    consignee: {
        title: "CONSIGNEE (Consignatario)",
        text: `
        El consignee o consignatario es el dueño de la mercancía en destino.
        <br><br>
        🔹 Destinatario legal de la mercancía.<br>
        🔹 Tiene derecho a reclamar y recibir la carga.<br>
        🔹 Figura como receptor oficial en el Bill of Lading.
        `
    },
    notify: {
        title: "NOTIFY PARTY",
        text: `
        Es la persona o empresa a la que la naviera avisa cuando la mercancía llega a destino.
        <br><br>
        🔹 Recibe el aviso de llegada del embarque.<br>
        🔹 Sirve solo como contacto informativo.<br>
        🔹 No tiene derecho sobre la mercancía. 
        `
    },
    booking: {
        title: "SEA WAYBILL NO.",
        text: `
        Identifica y rastrea el embarque, pero no otorga derecho de propiedad sobre la mercancía.
        <br><br>
        🔹 Número único para identificar el embarque.<br>
        🔹 Funciona como comprobante de transporte.<br>
        🔹 La carga se entrega directamente al consignatario.
        `
    },
    seawaybill: {
        title: "BOOKING NO.",
        text: `
        Es el acuerdo previo mediante el cual el shipper solicita y asegura espacio en un buque para su carga.
        <br><br>
        🔹 Reserva de espacio con la naviera.<br>
        🔹 Define fecha, ruta y tipo de contenedor.<br>
        🔹 Es la base para emitir el Bill of Lading.
        `
    },
    expreference: {
        title: "EXPORT REFERENCES",
        text: `
    Referencia para que el expedidor pueda usar para identificar el envío en su sistema.
    <br><br>
    🔹 Sirve para identificar el embarque internamente.<br>
    🔹 Facilita el seguimiento del envío.<br>
    🔹 Es solo informativo y administrativo.<br>
    🔹 Evita confusiones entre embarques similares.
    `
    },
    fmc: {
        title: "FORWARDING AGENT-REFERENCES",
        text: `
    Referencia para que el Forwarder pueda identificar la carga.
    <br><br>
    🔹 Referencias del agente de carga (Forwarder)<br>
    🔹 Uso interno del forwarder<br>
    🔹 No es aduanero, solo informativo.
    `
    },
    reived: {
        title: "CLÁUSULA LEGAL",
        text: `
    Es la cláusula legal estándar del BL.
    <br><br>
    La naviera confirma la recepción de la mercancía en aparente buen estado y establece que el Bill of Lading
    es el contrato oficial que rige el transporte, sustituyendo cualquier acuerdo previo y definiendo condiciones para la entrega de la carga.
    `
    },
    carriage: {
        title: "PRE-CARRIAGE BY",
        text: `
    Modo de transporte a través del cual las mercancías serán transportadas hasta el puerto de carga. Puede ser transporte terrestre, ferroviario o una combinación.
    <br><br>
    `
    },
    receipt: {
        title: "PLACE OF RECEIPT",
        text: `
    El lugar en el que la naviera toma posesión de la carga. Habitualmente es una ciudad o un código postal.
    <br><br>
    `
    },
    voyage: {
        title: "OCEAN VESSEL VOYAGE NO. FLAG",
        text: `
    El nombre de buque y número de identificación del viaje en el que se transporta la carga que se entregará al consignee en destino. 
    <br><br>
    `
    },
    portofloading: {
        title: "PORT OF LOADING",
        text: `
    Puerto en el que la mercancía será cargada en origen.
    <br><br>
    `
    },
    discharge: {
        title: "PORT OF DISCHARGE",
        text: `
    Puerto en destino al que llegará la mercancía.
    <br><br>
    `
    },
    finaldestination: {
        title: "FINAL DESTINATION",
        text: `
    El destino final de la mercancía, indicado solo como referencia informativa.
    <br><br>
    🔹 Indica el destino final del envío.<br>
    🔹 Es solo informativo para el shipper y consignee.<br>
    `
    },
    typeofmovement: {
        title: "TYPE OF MOVEMENT",
        text: `
    Indica cómo se mueve la carga desde origen hasta destino.
    <br><br>
    🔹 FCL (Full Container Load)<br>
    🔹 CY / CY (Container Yard / Container Yard)<br><br>
    El contenedor se entrega lleno en el puerto de origen y se recoge lleno en el puerto de destino, sin manipulación intermedia por la naviera.
    `
    },
    cntr: {
        title: "CNTR. NOS. W/SEAL NOS. MARKS & NUMBERS",
        text: `
    Indica las marcas e indicaciones visibles en la parte externa de la carga hechas con el objeto de identificar las mercancías.
    <br><br>
    🔹 Identifica el contenedor en el que va la mercancía.<br>
    🔹 Indica el sello de seguridad colocado al contenedor.<br>
    🔹 Marcas para identificar la mercancía. <br>
    🔹 Deben coincidir con los datos físicos del contenedor.
    `
    },
    quantity: {
        title: "QUANTITY (FOR CUSTOMS DECLARATION ONLY)",
        text: `
    Es la cantidad de unidades, bultos o piezas que se declara en el Bill of Lading y se informa a la aduana para fines de control y despacho.
    <br><br>
    🔹 Cantidad declarada a la aduana.<br>
    🔹 Uso exclusivo para control aduanero.<br>
    🔹 Debe coincidir con la documentación. <br>
    `
    },
    descrption: {
        title: "DESCRIPTION OF GOODS",
        text: `
    Es el apartado donde se indica qué mercancía se envía, de forma clara y general.
    <br><br>
    🔹 Tipo de mercancía.<br>
    🔹 Descripción comercial.<br>
    🔹 Información usada para transporte y aduana. <br>
    `
    },
    gross: {
        title: "GROSS WEIGHT",
        text: `
    Es el peso de la carga incluyendo embalaje, pero sin considerar el peso del contenedor.
    <br><br>
    🔹 Peso total de la mercancía.<br>
    🔹 Incluye embalaje.<br>
    🔹 Dato clave para transporte y aduana.<br>
    `
    },
    measurement: {
        title: "GROSS MEASUREMENT",
        text: `
    Es el espacio que ocupa la carga, normalmente expresado en metros cúbicos (m³).
    <br><br>
    🔹 Volumen total de la mercancía.<br>
    🔹 Incluye embalaje.<br>
    🔹 Usado para cálculo de flete y control logístico.<br>
    `
    },

};

document.querySelectorAll(".clickable").forEach(el => {
    el.addEventListener("click", () => {
        const key = el.dataset.key;
        const panel = document.getElementById("infoPanel");

        panel.innerHTML = `
            <h3>${info[key].title}</h3>
            <p>${info[key].text}</p>
        `;
    });
});
