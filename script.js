const calculate=()=>{
    let height = document.getElementById('height').value;
    let weight = document.getElementById('weight').value; 
     
    if (height === "" || weight === "") {
        document.getElementById('result').innerHTML = "Please Enter all values";
        return;
    }
    meterHeight = height*0.3048;
    totalheight = meterHeight*meterHeight;
    
    let bmi = weight/totalheight;
    bmi = bmi.toFixed(2);

    let message = "";

    if (bmi<18.5) {
        message -"Hey! you are under wieght"
    }
     else if(bmi>18.5 && bmi<24.9){
        message= "Well done ! you have normal weight"
    } else if(bmi>=25 && bmi<29.9){
        message = "Hey ! dude you are over weight";
    }
    
    else{
        message = "obese!"
    }

    document.getElementById('result').innerHTML = `${bmi}<b> : <b>${message}<b>`
}