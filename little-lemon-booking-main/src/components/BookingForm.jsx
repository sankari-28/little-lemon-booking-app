import { useState } from "react";
import { useNavigate } from "react-router-dom";

function BookingForm() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    date: "",
    time: "",
    guests: 1,
    occasion: "Birthday",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!formData.date) {
      newErrors.date = "Please select a date";
    }

    if (!formData.time) {
      newErrors.time = "Please select a time";
    }

    if (formData.guests < 1 || formData.guests > 10) {
      newErrors.guests = "Guests must be between 1 and 10";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    navigate("/confirmed");
  };

  return (
    <form onSubmit={handleSubmit} className="booking-form">
      {/* Date */}
      <label htmlFor="date">Choose Date</label>
      <input
        id="date"
        type="date"
        value={formData.date}
        onChange={(e) =>
          setFormData({
            ...formData,
            date: e.target.value,
          })
        }
      />
      {errors.date && <p className="error">{errors.date}</p>}

      {/* Time */}
      <label htmlFor="time">Choose Time</label>
      <select
        id="time"
        value={formData.time}
        onChange={(e) =>
          setFormData({
            ...formData,
            time: e.target.value,
          })
        }
      >
        <option value="">Select Time</option>
        <option>17:00</option>
        <option>18:00</option>
        <option>19:00</option>
        <option>20:00</option>
        <option>21:00</option>
      </select>
      {errors.time && <p className="error">{errors.time}</p>}

      {/* Guests */}
      <label htmlFor="guests">Number of Guests</label>
      <input
        id="guests"
        type="number"
        min="1"
        max="10"
        value={formData.guests}
        onChange={(e) =>
          setFormData({
            ...formData,
            guests: Number(e.target.value),
          })
        }
      />
      {errors.guests && <p className="error">{errors.guests}</p>}

      {/* Occasion */}
      <label htmlFor="occasion">Occasion</label>
      <select
        id="occasion"
        value={formData.occasion}
        onChange={(e) =>
          setFormData({
            ...formData,
            occasion: e.target.value,
          })
        }
      >
        <option>Birthday</option>
        <option>Anniversary</option>
        <option>Wedding</option>
        <option>Engagement</option>
        <option>Graduation</option>
        <option>Family Gathering</option>
        <option>Business Meeting</option>
        <option>Date Night</option>
        <option>Retirement Party</option>
        <option>Other</option>
      </select>

      <button type="submit">Reserve Table</button>
    </form>
  );
}

export default BookingForm;