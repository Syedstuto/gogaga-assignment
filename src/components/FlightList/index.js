import FlightCard from "../FlightCard";
import "./index.css";

const flights = [
  {
    airline: "Air India Express",
    logo: "/Assets/air india express.png",
    flightNo: "IX 2879 TC",
    departureTime: "12:05",
    arrivalTime: "13:30",
    from: "HYD",
    to: "GOI",
    duration: "01h 25m",
    stop: "Nearby Airport",
    seat: "9 seat(s) left",
    prices: [
      { amount: "13,300.00", type: "Publish" },
      { amount: "13,300.00", type: "Flexi" },
      { amount: "29,144.00", type: "XpressBiz" }
    ]
  },
  {
    airline: "Air India",
    logo: "/Assets/air india.png",
    flightNo: "IX 2879 TC",
    departureTime: "11:30",
    arrivalTime: "18:55",
    from: "HYD",
    to: "GOX",
    duration: "04h 30m",
    stop: "Nearby Airport",
    seat: "1 Stop(s) via BOM - 4 seats(s) left",
    highlight: true,
    prices: [
      { amount: "13,300.00", type: "SME" },
      { amount: "105,300.00", type: "Publish" }
    ]
  },

  {
    airline: "Indigo",
    logo: "/Assets/indigo.png",
    flightNo: "6E 426 SM | 6E 6944 SM",
    departureTime: "12:05",
    arrivalTime: "06:20",
    from: "HYD",
    to: "GOI",
    duration: "09h 30m + 1D",
    stop: "1 Stop(s) via PNQ",
    seat: "9 seat(s) left",
    prices: [
      { amount: "13,300.00", type: "SME" },
      { amount: "13,300.00", type: "Publish" }
    ]
  },

   {
    airline: "Star Air",
    logo: "/Assets/star air logo.png",
    flightNo: "S5 212 TQ2 | S5 210 TQ2",
    departureTime: "09:50",
    arrivalTime: "17:55",
    from: "HYD",
    to: "GOX",
    duration: "08h 25m",
    stop: "1 Stop(s) via RQY",
    seat: "5 seat(s) left",
    prices: [
      { amount: "13,300.00", type: "Regular" },
      { amount: "13,300.00", type: "Flexi" },
      { amount: "13,300.00", type: "Comfort" }
    ]
  },

  {
    airline: "Star Air",
    logo: "/Assets/star air logo.png",
    flightNo: "S5 212 TQ2 | S5 210 TQ2",
    departureTime: "09:50",
    arrivalTime: "17:55",
    from: "HYD",
    to: "GOX",
    duration: "08h 25m",
    stop: "1 Stop(s) via RQY",
    seat: "5 seat(s) left",
    prices: [
      { amount: "13,300.00", type: "Regular" },
      { amount: "13,300.00", type: "Flexi" },
      { amount: "13,300.00", type: "Comfort" }
    ]
  }

];

const FlightList = () => {
  return (
    <div className="flight-list">
      <div className="column">
        {flights.map((f, i) => (
          <FlightCard key={i} data={f} />
        ))}
      </div>

      <div className="column">
        {flights.map((f, i) => (
          <FlightCard key={i} data={f} />
        ))}
      </div>
    </div>
  );
};

export default FlightList;