///////////////////////////////////////////////////////////
/// Faqat data.json o'qish uchun mo'ljallangan funkiya  ///
///////////////////////////////////////////////////////////
function ConvertJsonToJs(){
    // JSON ni o‘qish
    let txt = app.ReadFile("data.json");

    // JS kodga aylantirish
    let jsFunc = "\n\nfunction dataGet(){ return DATA }"
    let jsCode = "var DATA = " + txt + jsFunc;
    
    // JS faylga yozish
    app.WriteFile("TMP/data.js", jsCode);
}

///////////////////////////////////////////////////////////
///         ASOSIY FIREBASE FUNKSIYALARI                ///
///////////////////////////////////////////////////////////
function initDB(cfg){
    firebase.initializeApp(cfg);
    return firebase.database();    
}

function push_JSON_to_DB( database, path ){
    try {

        if(!app.FileExists( path )){
            ConvertJsonToJs();
        }
    
        app.Script(path, true);
    
        let data = dataGet(); // path dan object
    
        // Firebase root reference
        let dbRef = database.ref("/");  
    
        // User ma'lumotlarini yozish
        dbRef.child("users").child(data.user.id).set(data.user);
    
        // Har bir project ni yozish
        data.projects.forEach(project => {
            dbRef.child("projects").child(project.id).set(project);
        });
    
        app.ShowPopup("Firebase ga yozildi!");
        app.Alert(data.user.email, "API KEY");
    
    } catch(err) {
        app.Alert(err.message, "Xatolik");
    }
}
