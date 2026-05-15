export default function FloatingHearts() {
  return (
    <>
      {[...Array(18)].map((_, i) => (
        <div
          key={i}
          className="floating-heart text-pink-400 text-2xl"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 8}s`,
            fontSize: `${20 + Math.random() * 20}px`
          }}
        >
          ❤️
        </div>
      ))}
    </>
  )
}