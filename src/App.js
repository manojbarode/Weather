import React, { useState, useEffect } from "react";
import axios from "axios";

const Weather = () => {
  const [city, setCity] = useState("Indore");
  const [weather, setWeather] = useState(null);
  const [dateTime, setDateTime] = useState(new Date());

  const API_KEY = "YOUR_API_KEY"; 

  useEffect(() => {
    fetchWeather(city);

    // Update time every second
    const timer = setInterval(() => {
      setDateTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const fetchWeather = async (cityName) => {
    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=6b1581a7cb449eb1cfefd7ca37085e48&units=metric`
      );
      setWeather(res.data);
      console.log(res.data);
      
    } catch (err) {
      alert("City not found!");
    }
  };

  const handleSearch = () => {
    fetchWeather(city);
  };

  return (
    <div style={{ background: "#7f547aff", minHeight: "100vh", padding: "30px", color: "white" }}>
      <div style={{ textAlign: "center" }}>
        <input type="text" value={city} onChange={(e) => setCity(e.target.value)}
        style={{ padding: "10px", width: "300px", borderRadius: "5px" }}
        />
        <button onClick={handleSearch} style={{ padding: "10px 20px", 
        marginLeft: "10px", borderRadius: "5px", background: "gray", color: "white" }}
        >Search</button>
      </div>

      {weather && (
        <div
          style={{
            margin: "30px auto",
            maxWidth: "350px",
            background: "white",
            borderRadius: "20px",
            padding: "20px",
            textAlign: "center",
            color: "black",
            boxShadow: "0px 4px 15px rgba(0,0,0,0.4)",
          }}
        >
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="weather-icon"
            style={{ width: "100px" }}
          />
          <h2>{Math.round(weather.main.temp)}°C</h2>
          <h3>{weather.weather[0].main}</h3>
          <p>
            {weather.name}, {weather.sys.country}
          </p>

          <div
            style={{
              display: "flex",
              justifyContent: "space-around",
              marginTop: "20px",
              fontSize: "14px",
            }}
          >
            <div>
              🌅 {new Date(weather.sys.sunset * 1000).toLocaleTimeString()}
              <br />
              SunSet
            </div>
            <div>
              💧 {weather.main.humidity}%
              <br />
              Humidity
            </div>
            <div>
              🌡 {weather.main.pressure} hPa
              <br />
              Pressure
            </div>
            <div>
              💨 {weather.wind.speed} m/s
              <br />
              Speed
            </div>
          </div>
        </div>
      )}

      <div
        style={{
          background: "teal",
          color: "white",
          padding: "15px",
          textAlign: "center",
          borderRadius: "5px",
          margin: "-272px auto",
          maxWidth: "360px",
          fontWeight: "bold",
          fontSize: "18px",
        }}
      >
        {dateTime.toLocaleString()}
      </div>
    </div>
  );
};

export default Weather;
