let adults=1,children=0,infants=0;

function showStep(stepNo){
 document.querySelectorAll(".step").forEach(i=>i.classList.add("hidden"));
 document.getElementById("step"+stepNo).classList.remove("hidden");
 document.querySelectorAll(".steps span").forEach(i=>i.classList.remove("active"));
 document.getElementById("s"+stepNo).classList.add("active");
}

function nextStep1(){
 let name=document.getElementById("name").value;
 let start=document.getElementById("startLocation").value;
 let end=document.getElementById("endLocation").value;
 let valid=true;
 document.getElementById("nameErr").textContent="";
 document.getElementById("startErr").textContent="";
 document.getElementById("endErr").textContent="";
 if(name===""){document.getElementById("nameErr").textContent="Enter your name";valid=false;}
 if(start===""){document.getElementById("startErr").textContent="Enter your start location";valid=false;}
 if(end===""){document.getElementById("endErr").textContent="Enter your end location";valid=false;}
 if(valid) showStep(2);
}

function nextStep2(){
 let startDate=document.getElementById("startDate").value;
 let endDate=document.getElementById("endDate").value;
 let valid=true;
 document.getElementById("startDateErr").textContent="";
 document.getElementById("endDateErr").textContent="";
 if(startDate===""){document.getElementById("startDateErr").textContent="Select start date";valid=false;}
 if(endDate===""){document.getElementById("endDateErr").textContent="Select end date";valid=false;}
 if(startDate && endDate && endDate<startDate){document.getElementById("endDateErr").textContent="The end date cannot be less than the start date";valid=false;}
 if(valid) showStep(3);
}

function previous(n){showStep(n);}
function next(n){showStep(n);}

function changeAdults(v){adults=Math.max(1,adults+v);document.getElementById("adultCount").textContent=adults;}
function changeChildren(v){children=Math.max(0,children+v);document.getElementById("childCount").textContent=children;}
function changeInfants(v){infants=Math.max(0,infants+v);document.getElementById("infantCount").textContent=infants;}

function toggleAssistance(){
 let c=document.getElementById("needHelp");
 let s=document.getElementById("assistanceType");
 c.checked?s.classList.remove("hidden"):s.classList.add("hidden");
}

function showConfirmation(){
 document.getElementById("summary").innerHTML=`
 <p><b>Name:</b> ${name.value}</p>
 <p><b>From:</b> ${startLocation.value}</p>
 <p><b>To:</b> ${endLocation.value}</p>
 <p><b>Start Date:</b> ${startDate.value}</p>
 <p><b>End Date:</b> ${endDate.value}</p>
 <p><b>Adults:</b> ${adults}</p>
 <p><b>Children:</b> ${children}</p>
 <p><b>Infants:</b> ${infants}</p>`;
 showStep(5);
}

function confirmTrip(){
 document.getElementById("step5").classList.add("hidden");
 document.getElementById("success").classList.remove("hidden");
}

function resetForm(){location.reload();}
