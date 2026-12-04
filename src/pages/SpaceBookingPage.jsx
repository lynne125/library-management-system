import { useState } from "react";

function SpaceBookingPage() {
  const [space, setSpace] =
    useState("");

  const [date, setDate] =
    useState("");

  const [startTime,
    setStartTime] =
    useState("");

  const [endTime,
    setEndTime] =
    useState("");

  function handleSubmit(e) {
    e.preventDefault();

    alert(
      "Booking Submitted"
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
    >
      <h1>
        Space Booking
      </h1>

      <select
        value={space}
        onChange={(e) =>
          setSpace(
            e.target.value
          )
        }
      >
        <option value="">
          Select Space
        </option>

        <option>
          Study Room 1
        </option>

        <option>
          Study Room 2
        </option>

        <option>
          Conference Room
        </option>
      </select>

      <br />
      <br />

      <input
        type="date"
        value={date}
        onChange={(e) =>
          setDate(
            e.target.value
          )
        }
      />

      <br />
      <br />

      <input
        type="time"
        value={startTime}
        onChange={(e) =>
          setStartTime(
            e.target.value
          )
        }
      />

      <br />
      <br />

      <input
        type="time"
        value={endTime}
        onChange={(e) =>
          setEndTime(
            e.target.value
          )
        }
      />

      <br />
      <br />

      <button type="submit">
        Book
      </button>
    </form>
  );
}

export default SpaceBookingPage;