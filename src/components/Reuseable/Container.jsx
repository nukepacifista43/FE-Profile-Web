import React from "react";

function Container({
  children,
  width = "200px",
  height = "px",
  backgroundColor = "#fff",
  borderRadius = "8px",
  padding = "16px",
  margin = "0 auto",
  boxShadow = "0 2px 8px rgba(63, 63, 63, 0.1)",
  display = "block",
  justifyContent,
  alignItems,
  flexDirection,
  style = {},
  ...rest
}) {
  return (
    <div
      style={{
        width,
        height,
        backgroundColor,
        borderRadius,
        padding,
        margin,
        boxShadow,
        display,
        justifyContent,
        alignItems,
        flexDirection,
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}

export default Container;
