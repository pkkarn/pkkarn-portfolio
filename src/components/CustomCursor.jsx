import React, { useEffect, useState, useRef } from 'react';

const CustomCursor = () => {
  const mainCursorRef = useRef(null);
  const ringCursorRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Check if device supports touch
    const checkTouch = () => {
      setIsTouchDevice(
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0 ||
        navigator.msMaxTouchPoints > 0
      );
    };
    checkTouch();

    if (isTouchDevice) return;

    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const handleMouseMove = (e) => {
      if (!isVisible) setIsVisible(true);
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.body.addEventListener('mouseleave', handleMouseLeave);
    document.body.addEventListener('mouseenter', handleMouseEnter);

    // Setup interactive hover listeners
    const addHoverListeners = () => {
      const interactives = document.querySelectorAll('a, button, input, textarea, select, [role="button"], .interactive-element');
      interactives.forEach((el) => {
        el.addEventListener('mouseenter', () => setIsHovered(true));
        el.addEventListener('mouseleave', () => setIsHovered(false));
      });
    };

    addHoverListeners();

    // Create a MutationObserver to listen for dynamically added elements (like CLI inputs)
    const observer = new MutationObserver(addHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    let animationFrameId;

    // Smooth tracking loop (lerp)
    const updateCursor = () => {
      mouse.x += (mouse.targetX - mouse.x) * 0.25;
      mouse.y += (mouse.targetY - mouse.y) * 0.25;

      if (mainCursorRef.current) {
        mainCursorRef.current.style.transform = `translate3d(${mouse.targetX}px, ${mouse.targetY}px, 0)`;
      }

      if (ringCursorRef.current) {
        ringCursorRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
      }

      animationFrameId = requestAnimationFrame(updateCursor);
    };

    updateCursor();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
      document.body.removeEventListener('mouseenter', handleMouseEnter);
      observer.disconnect();
      cancelAnimationFrame(animationFrameId);
    };
  }, [isVisible, isTouchDevice]);

  if (isTouchDevice || !isVisible) return null;

  return (
    <>
      {/* Small dot exactly at cursor */}
      <div
        ref={mainCursorRef}
        style={{
          position: 'fixed',
          top: -3,
          left: -3,
          width: 6,
          height: 6,
          backgroundColor: '#00f0ff',
          borderRadius: '50%',
          zIndex: 9999,
          pointerEvents: 'none',
          transform: 'translate3d(0, 0, 0)',
          transition: 'width 0.2s, height 0.2s, background-color 0.2s'
        }}
      />
      {/* Outer delayed floating ring */}
      <div
        ref={ringCursorRef}
        style={{
          position: 'fixed',
          top: -16,
          left: -16,
          width: 32,
          height: 32,
          border: '1.5px solid #b500ff',
          borderRadius: '50%',
          zIndex: 9998,
          pointerEvents: 'none',
          transform: 'translate3d(0, 0, 0)',
          // Adjust sizing based on interaction state
          transformOrigin: 'center',
          scale: isClicking ? '0.75' : isHovered ? '1.6' : '1',
          borderColor: isHovered ? '#00f0ff' : '#b500ff',
          backgroundColor: isHovered ? 'rgba(0, 240, 255, 0.05)' : 'rgba(0, 0, 0, 0)',
          boxShadow: isHovered ? '0 0 12px rgba(0, 240, 255, 0.3)' : 'none',
          transition: 'scale 0.25s cubic-bezier(0.25, 1, 0.5, 1), border-color 0.25s, background-color 0.25s, box-shadow 0.25s'
        }}
      />
    </>
  );
};

export default CustomCursor;
