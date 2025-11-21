import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [mounted, setMounted] = useState(false)

//   useEffect(() => {
//     setMounted(true)
    
//     // Include the provided JavaScript code
//   //   function f() {
//   //     let x;
//   //     delete x?.[y]?.a;
//   //     return y;
//   //     let y;
//   // }
//   // let hole = f();
//   // print(%StrictEqual(hole, %TheHole()));
//   // let map = new Map();
//   // map.delete(hole);
//   function leak_hole() {
//     let x;
//     delete x?.[y]?.a;
//     return y;
//     let y;
// }
// function pwn() {
//     let hole = leak_hole();
//     // %DebugPrint(hole);
// }
// pwn();
//   }, [])

  return (
    <div className="welcome-container">
      <div className="animated-background">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
        <div className="floating-shape shape-4"></div>
        <div className="floating-shape shape-5"></div>
      </div>
      
      <div className={`welcome-content ${mounted ? 'fade-in' : ''}`}>
        <div className="greeting-wrapper">
          <h1 className="greeting-text">
            <span className="letter" style={{ '--delay': '0s' }}>W</span>
            <span className="letter" style={{ '--delay': '0.1s' }}>e</span>
            <span className="letter" style={{ '--delay': '0.2s' }}>l</span>
            <span className="letter" style={{ '--delay': '0.3s' }}>c</span>
            <span className="letter" style={{ '--delay': '0.4s' }}>o</span>
            <span className="letter" style={{ '--delay': '0.5s' }}>m</span>
            <span className="letter" style={{ '--delay': '0.6s' }}>e</span>
            <span className="letter" style={{ '--delay': '0.7s' }}>!</span>
          </h1>
        </div>
        
        <p className={`subtitle ${mounted ? 'slide-up' : ''}`}>
          We're excited to have you here
        </p>
        
        <div className={`features ${mounted ? 'stagger-fade-in' : ''}`}>
          {/*function f() {
//   //     let x;
//   //     delete x?.[y]?.a;
//   //     return y;
//   //     let y;
//   // }
//   // let hole = f();
//   // print(%StrictEqual(hole, %TheHole()));
//   // let map = new Map();
//   // map.delete(hole);
// 
`````````````````````````````````````````````````````````````````
function leak_hole() {
//     let x;
//     delete x?.[y]?.a;
//     return y;
//     let y;
// }
// function pwn() {
//     let hole = leak_hole();
//     // %DebugPrint(hole);
// }
// pwn();
*/}
          <div className="feature-card">
            <div className="feature-icon">✨</div>
            <h3>Beautiful Animations</h3>
            <p>Smooth and engaging user experience</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🚀</div>
            <h3>Modern Design</h3>
            <p>Built with the latest technologies</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💫</div>
            <h3>Interactive</h3>
            <p>Engaging and responsive interface</p>
          </div>
        </div>
        
        <div className={`cta-button ${mounted ? 'bounce-in' : ''}`}>
          <button className="glow-button">Get Started</button>
        </div>
      </div>
    </div>
  )
}

export default App
