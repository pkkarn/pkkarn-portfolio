import React, { useRef, useState, useEffect } from 'react';

const MagneticButton = ({ children, range = 45, speed = 0.35, className = '', style = {}, ...props }) => {
  const buttonRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return;

    const handleMouseMove = (e) => {
      const rect = button.getBoundingClientRect();
      const x = e.clientX - (rect.left + rect.width / 2);
      const y = e.clientY - (rect.top + rect.height / 2);
      const distance = Math.hypot(x, y);

      if (distance < range) {
        setIsHovered(true);
        // Magnetic pull effect
        setPosition({
          x: x * speed,
          y: y * speed
        });
      } else {
        setIsHovered(false);
        setPosition({ x: 0, y: 0 });
      }
    };

    const handleMouseLeave = () => {
      setIsHovered(false);
      setPosition({ x: 0, y: 0 });
    };

    window.addEventListener('mousemove', handleMouseMove);
    button.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      button.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [range, speed]);

  return (
    <div
      ref={buttonRef}
      className={`${className} interactive-element`}
      style={{
        ...style,
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)',
        display: 'inline-block'
      }}
      {...props}
    >
      {children}
    </div>
  );
};

export default MagneticButton;
