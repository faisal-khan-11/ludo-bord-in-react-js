import React, { useState, useEffect } from 'react';

function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    // Cleanup on component unmount
    return () => clearInterval(timer);
  }, []);  // Empty dependency array means it runs only once, like componentDidMount.

  return <p>Time: {seconds}s</p>;
}

export default Timer;
