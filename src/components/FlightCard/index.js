import { PiHandbag } from "react-icons/pi";
import { IoBagCheckOutline } from "react-icons/io5";
import { RiMoneyRupeeCircleFill } from "react-icons/ri";
import { FcRules } from "react-icons/fc";
import "./index.css";

const FlightCard = ({ data }) => {
  return (
    <div className={`flight-card ${data.highlight ? "highlight" : ""}`}>
      {/* TOP ROW */}
      <div className="flight-top">
        <div className="airline">
          <img src={data.logo} alt={data.airline} />
          <div>
            <h4>{data.airline}</h4>
            <p>{data.flightNo}</p>
          </div>
        </div>

        <div className="time">
          <h4>{data.departureTime}</h4>
          <p>{data.from}</p>
        </div>

        <div className="duration">
          <span>{data.duration}</span>
          <div className="line" />
          <small className="seat">{data.seat}</small>
          <small className="stop">{data.stop}</small>
          
        </div>

        <div className="time">
          <h4>{data.arrivalTime}</h4>
          <p>{data.to}</p>
        </div>
      </div>

      {/* PRICE ROW */}
      <div className="price-row">
        {data.prices.map((p, i) => (
          <label key={i} className="price-box">
            <input type="checkbox" defaultChecked={i === 0} />
            <span className="amount">₹ {p.amount}</span>
            <span className={`tag ${p.type.toLowerCase()}`}>{p.type}</span>
          </label>
        ))}
      </div>

      {/* FOOTER */}
      <div className="flight-footer">
        <span><PiHandbag /> Hand Baggage - 7 Kg</span>
        <span><IoBagCheckOutline /> Check-In Baggage</span>
        <span><RiMoneyRupeeCircleFill /> Refundable</span>
        <span><FcRules /> Rules</span>
      </div>
    </div>
  );
};

export default FlightCard;