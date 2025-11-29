const api_key = '3f90e77cde250802ab7a8bef43c3914d'
const input_fi = document.getElementById('input')
const btn = document.getElementById('button')
const display = document.getElementById('display')
const temp = document.getElementById('temp')
const desc = document.getElementById('des')


async function weather_info() {
  const input_val = input_fi.value.trim()
  input_fi.value= ''
  if(input_val === ''){
    alert('enter the valit city name')
    return;
  }

  const url =`https://api.openweathermap.org/data/2.5/weather?q=${input_val}&appid=${api_key}&units=metric`
  try{
    const response = await fetch(url)
     if (!response.ok) {
      if (response.status === 404) {
        throw new Error('City not found. Try another name.');
      } else {
        throw new Error('Something went wrong. Please try again.');
      }
    }

    const data = await response.json()
    display.textContent = data.name
    temp.textContent = `${Math.round(data.main.temp)}°C`
    desc.textContent = data.weather[0].description

  }catch (error){
    console.error('error fetching error',error);
    
  }
}

btn.addEventListener('click',weather_info)