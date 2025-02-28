// import { useState, useEffect } from "react";

// function Cursor() {
//   const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
//   const [dotPosition, setDotPosition] = useState({ x: 0, y: 0 });
//   const [circlePosition, setCirclePosition] = useState({ x: 0, y: 0 });
//   const [dotSize, setDotSize] = useState(12); // Default dot size
//   const [isClicked, setIsClicked] = useState(false); // Track click state
//   const dotMaxSize = 30; // Maximum size for the dot (same as outer circle)

//   useEffect(() => {
//     const handleMouseMove = (event) => {
//       setCursorPosition({ x: event.clientX, y: event.clientY });
//     };
//     window.addEventListener("mousemove", handleMouseMove);
//     return () => window.removeEventListener("mousemove", handleMouseMove);
//   }, []);

//   useEffect(() => {
//     const dotMoveSpeed = 0.6;
//     const dotInterval = setInterval(() => {
//       setDotPosition((prevPosition) => {
//         const deltaX = cursorPosition.x - prevPosition.x;
//         const deltaY = cursorPosition.y - prevPosition.y;
//         return {
//           x: prevPosition.x + deltaX * dotMoveSpeed,
//           y: prevPosition.y + deltaY * dotMoveSpeed,
//         };
//       });
//     }, 10);
//     return () => clearInterval(dotInterval);
//   }, [cursorPosition]);

//   useEffect(() => {
//     const circleMoveSpeed = 0.3;
//     const circleInterval = setInterval(() => {
//       setCirclePosition((prevPosition) => {
//         const deltaX = dotPosition.x - prevPosition.x;
//         const deltaY = dotPosition.y - prevPosition.y;
//         return {
//           x: prevPosition.x + deltaX * circleMoveSpeed,
//           y: prevPosition.y + deltaY * circleMoveSpeed,
//         };
//       });
//     }, 10);
//     return () => clearInterval(circleInterval);
//   }, [dotPosition]);

//   const handleClick = () => {
//     console.log("Clicked!");
//     setIsClicked(true);
//     setDotSize(dotMaxSize); // Expand dot
//   };

//   const handleMouseUp = () => {
//     console.log("Mouse Released!");
//     setIsClicked(false);
//     setDotSize(12); // Reset dot size
//   };

//   return (
//     <>

//       {/* Outer circle */}
//       <div
//         style={{
//           position: "absolute",
//           top: `${circlePosition.y}px`,
//           left: `${circlePosition.x}px`,
//           width: `${dotMaxSize}px`,
//           height: `${dotMaxSize}px`,
//           borderRadius: "50%",
//           backgroundColor: "transparent",
//           border: "2px solid rgba(178, 240, 247, 1)",
//           pointerEvents: "none",
//           transform: "translate(-50%, -50%)",
//         }}
//       />

//       {/* Dot */}
//       <div
//         onMouseDown={handleClick} // Register click
//         onMouseUp={handleMouseUp} // Reset on release
//         style={{
//           position: "absolute",
//           top: `${dotPosition.y}px`,
//           left: `${dotPosition.x}px`,
//           width: `${dotSize}px`,
//           height: `${dotSize}px`,
//           borderRadius: "50%",
//           backgroundColor: "rgba(178, 240, 247, 1)",
//           transform: "translate(-50%, -50%)",
//           transition: "width 0.3s ease, height 0.3s ease",
//         }}
//       />
//     </>
//   );
// }

// export default Cursor;

import { useState, useEffect } from "react";
import SEO from "./SEO";

function Cursor() {
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [dotPosition, setDotPosition] = useState({ x: 0, y: 0 });
  const [circlePosition, setCirclePosition] = useState({ x: 0, y: 0 });
  const [dotSize, setDotSize] = useState(9); // Default dot size
  const dotMaxSize = 25; // Maximum size for the dot (same as outer circle)

  useEffect(() => {
    // Track cursor movement
    const handleMouseMove = (event) => {
      setCursorPosition({ x: event.clientX, y: event.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    // Track mouse down to expand the dot
    const handleMouseDown = () => {
      setDotSize(dotMaxSize);
    };

    // Track mouse up to reset the dot size
    const handleMouseUp = () => {
      setDotSize(9);
    };

    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  useEffect(() => {
    const animateDot = () => {
      setDotPosition((prevPosition) => {
        const deltaX = cursorPosition.x - prevPosition.x;
        const deltaY = cursorPosition.y - prevPosition.y;
        return {
          x: prevPosition.x + deltaX * 0.7,
          y: prevPosition.y + deltaY * 0.7,
        };
      });
      requestAnimationFrame(animateDot);
    };

    animateDot();
    return () => cancelAnimationFrame(animateDot);
  }, [cursorPosition]);

  useEffect(() => {
    const animateCircle = () => {
      setCirclePosition((prevPosition) => {
        const deltaX = dotPosition.x - prevPosition.x;
        const deltaY = dotPosition.y - prevPosition.y;
        return {
          x: prevPosition.x + deltaX * 0.2,
          y: prevPosition.y + deltaY * 0.2,
        };
      });
      requestAnimationFrame(animateCircle);
    };

    animateCircle();
    return () => cancelAnimationFrame(animateCircle);
  }, [dotPosition]);

  return (
    <>
      {/* ✅ Add SEO Component */}
      <SEO
        title="Best Home Loans in India - Compare & Apply Online | BestLoans"
        description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
        keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
        canonical="https://bestloans.co.in/"
      />
      {/* Outer circle */}
      <div
        style={{
          position: "absolute",
          top: `${circlePosition.y}px`,
          left: `${circlePosition.x}px`,
          width: `${dotMaxSize}px`,
          height: `${dotMaxSize}px`,
          borderRadius: "50%",
          backgroundColor: "transparent",
          border: "2px solid rgba(178, 240, 247, 1)",
          pointerEvents: "none", // Allow interactions with underlying elements
          transform: "translate(-50%, -50%)",
          zIndex: "9999",
        }}
      />

      {/* Dot */}
      <div
        style={{
          position: "absolute",
          top: `${dotPosition.y}px`,
          left: `${dotPosition.x}px`,
          width: `${dotSize}px`,
          height: `${dotSize}px`,
          borderRadius: "50%",
          backgroundColor: "rgba(178, 240, 247, 1)",
          transform: "translate(-50%, -50%)",
          transition: "width 0.3s ease, height 0.3s ease",
          pointerEvents: "none", // Allow interactions with underlying elements
          zIndex: "9999",
        }}
      />
    </>
  );
}

export default Cursor;
