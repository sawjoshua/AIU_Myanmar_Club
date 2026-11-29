function MyanmarStripe({ className = "" }) {
  return (
    <div aria-hidden="true" className={`flex h-[5px] w-full ${className}`}>
      <div className="w-1/3 bg-[#f2b91b]" />
      <div className="w-1/3 bg-[#32a852]" />
      <div className="w-1/3 bg-[#e9273f]" />
    </div>
  );
}

export default MyanmarStripe;
