// cfg.MUI
// cfg.Light
//https://pachat-bdabe-default-rtdb.firebaseio.com/
app.LoadScript("Html/firebase-app.js")
app.LoadScript("Html/firebase-auth.js")
app.LoadScript("Html/firebase-database.js")

//Called when application is started.
function OnStart()
{
	//Create full screen layout with controls vertically centered.
	lay = app.CreateLayout( "linear", "VCenter,FillXY" )
    
    app.Script( "config.js", true );
    cfg = CFG();

    // app.Alert( cfg.apiKey, "API KEY" );
    
    app.Script( "RTDB.js", true );
       
    // DB init
    database = initDB( cfg )
    // push data to Firebase
    // json avval convert to js qilingan
    // shuning uchun converted path used
    push_JSON_to_DB( database, "TMP/data.js" );
	 
	//Add layout to app.	
	app.AddLayout( lay )
}
