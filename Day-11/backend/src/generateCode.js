const generateCode=()=>{
    const mainString="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ01234567890"
let shortcode=""
    for(let i=0; i<6; i++){
shortcode+=mainString.charAt(Math.floor(Math.random() * 62))
 }
return shortcode
   
}
export default generateCode