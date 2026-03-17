import React from "react";
const Card = ({ name, photo, dis }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md m-4">
      <h1 className="text-xl font-bold">{name}</h1>
      <img src={photo} alt={name} className="w-40 h-40 object-cover rounded" />
      <p className="mt-5">
      {dis}
      </p>
    </div>
  );
};

export default Card;