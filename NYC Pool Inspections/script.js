let data, info;

async function init(){   
  let link = "pi.json";
  info = await fetch(link);
  data = await info.json();
  
  output = document.getElementById("output");
  result = document.getElementById("result");

  let build = "";
  let ct = 0;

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
              </div>`;    
    ct++;
  }

  result.innerHTML = `${ct} Results found`;
  output.innerHTML = build;
}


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

function filterByBorough(){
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

function inspectionsByBorough(){
  let q = 0, bk = 0, bx = 0, m = 0, s = 0;
  
  for(let i = 0; i < data.length; i++){
    let inspection = data[i];
    if(inspection.bo == "QU"){
      q++;
    }else if(inspection.bo == "MA"){
      m++;
    }else if(inspection.bo == "BK"){
      bk++;
    }else if(inspection.bo == "BX"){
      bx++;
    }else if(inspection.bo == "SI"){
      s++;
    }
  }


  let chartData = [
    ["QUEENS", q],
    ["MANHATTAN", m],
    ["BROOKLYN", bk],
    ["BRONX", bx],
    ["STATEN ISLAND", s]
  ];
  
    
  let chartType = document.getElementById("chartType").value;
  
  displayChart(chartData, "output", chartType);
}

function displayChart(data, chart_id, chart_type){
  let chart = c3.generate({
    bindto: `#${chart_id}`,
    data: {
    columns: data,
    type: chart_type
    }
  });
}