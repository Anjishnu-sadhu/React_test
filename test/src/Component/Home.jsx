import React from "react";
import Card from './Card';
import heroImage from '../assets/hero.png';

const Home = () => {
  return (
    <div className="bg-amber-200     flex items-center justify-center h-screen flex-col">
      <h1 className="text-4xl font-bold mb-8">Home</h1>
      <div className='flex flex-wrap justify-center gap-8'>
        <Card name={'Nil'}
        photo={heroImage}
        dis={"Hello im Nil "}
        />
        <Card name={'Niti'}
        photo={heroImage}
        dis={"Hello im Niti "}
        />
        <Card name={'Mukesh'}
        photo={heroImage}
        dis={"Hello im Mukesh"}
        />
      </div>
    </div>
  );
};

export default Home;