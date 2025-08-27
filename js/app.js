async function get(){
    const response = await axios.post("https://reqres.in/api/login",{email:"eve.holt@reqres.in",password:"cityslicka"},{
        headers:{
            "x-api-key": "reqres-free-v1"
        }
    })
    console.log(response)
};
get()
