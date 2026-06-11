let data, info, leftPanel, mapObj;

async function init(){   
  let link = "pi.json";
  info = await fetch(link);
  data = await info.json();

  leftPanel = get("leftPanel2");
  let build = "";

  for(let i = 0; i < data.length; i+=1) {
    let complaint = data[i];
    build += card(complaint);
  }

  //Display results
  leftPanel2.innerHTML = build;  
}

async function init(){   
  let link = "pi.json";
  info = await fetch(link);
  data = await info.json();
  
  let output = document.getElementById("output");
  let build = "";

  for(let i = 0; i < data.length; i+=1){
    let inspection = data[i];
    build += `<div class="fitted card">
                 <h3>${inspection.inspection_type}</h3>
                 <hr>
                 <p>PHH Violations: ${inspection.of_phh_violations}</p>
                 <p>Critical Violations: ${inspection.of_critical_violations}</p>
                 <p>General Violations: ${inspection.of_general_violations}</p>
                 <hr>
                 <p>Zip Code: ${inspection.zip}</p>
                 <hr>
                 <p>Borough: ${inspection.bo}</p>
              </div>`    
  }
  rightPanel1.innerHTML = build;
}

// Code below demonstrates the basic process to filter information by borough. Use this as a guide for Challenges 2 and 4 below.
function filterbyInspectionType(){
  let output = document.getElementById("output");
  let inspectionType = document.getElementById("inspectionType").value;
  let result = document.getElementById("result");
  
  let build = "";
  let ct = 0;

  for(let i = 0; i < data.length; i+=1){
    let inspection = data[i];
    if(inspection.inspection_type == inspectionType){
      build += `<div class="fitted card">
                    <h3>${inspection.inspection_type}</h3>
                    <hr>
                    <p>PHH Violations: ${inspection.of_phh_violations}</p>
                    <p>Critical Violations: ${inspection.of_critical_violations}</p>
                    <p>General Violations: ${inspection.of_general_violations}</p>
                    <hr>
                    <p>Zip Code: ${inspection.zip}</p>
                    <hr>
                    <p>Borough: ${inspection.bo}</p>
                </div>`;
      ct += 1;
    }
  }
  result.innerHTML = `${ct} Results found.`
  output.innerHTML = build;
}

// Challenge 2: Create an event handler (function) to filter the 311 Service Request by zip code.
function filterByZipCode(){
  let output = document.getElementById("output");
  let zipCode = document.getElementById("zipcode").value;
  let result = document.getElementById("result");
  
  let build = "";
  let ct = 0;

  for(let i = 0; i < data.length; i+=1){
    let inspection = data[i];
    if(inspection.zip == zipCode){
      build += `<div class="fitted card">
                    <h3>${inspection.inspection_type}</h3>
                    <hr>
                    <p>PHH Violations: ${inspection.of_phh_violations}</p>
                    <p>Critical Violations: ${inspection.of_critical_violations}</p>
                    <p>General Violations: ${inspection.of_general_violations}</p>
                    <hr>
                    <p>Zip Code: ${inspection.zip}</p>
                    <hr>
                    <p>Borough: ${inspection.bo}</p>
                </div>`;
      ct += 1;
    }
  }
  result.innerHTML = `${ct} Results found.`
  output.innerHTML = build;
}


// Challenge 4: Create an event handler (function) to filter the 311 Service Request by complaint type.
function filterByborough(){
  let output = document.getElementById("output");
  let borough = document.getElementById("borough").value;
  let result = document.getElementById("result");
  let build = "";
  let ct = 0;

  for(let i = 0; i < data.length; i+=1){
    let inspection = data[i];
    if(inspection.bo == borough){
      build += `<div class="fitted card">
                    <h3>${inspection.inspection_type}</h3>
                    <hr>
                    <p>PHH Violations: ${inspection.of_phh_violations}</p>
                    <p>Critical Violations: ${inspection.of_critical_violations}</p>
                    <p>General Violations: ${inspection.of_general_violations}</p>
                    <hr>
                    <p>Zip Code: ${inspection.zip}</p>
                    <hr>
                    <p>Borough: ${inspection.bo}</p>
                </div>`;
      ct += 1;
    }
  }
  result.innerHTML = `${ct} Results found.`
  output.innerHTML = build;
}

function filterByBoro(){
  leftPanel = get("leftPanel");
  let boro = get("borough").value;
  let build = "";
  
  for(let i = 0; i < data.length; i++){
      let inspection = data[i];
      if (inspection.bo == boro){		
        build += card(complaint);
      }
  }
  leftPanel1.innerHTML = build; 
}