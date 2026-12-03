const HOMEGIF = () => (
  <div className="relative w-full h-full overflow-hidden bg-[#101010]">
    <img
  src={`${import.meta.env.BASE_URL}HOME.gif`}
  alt=""
  className="absolute inset-0 w-full h-full object-contain scale-125"
/>
    <div className="absolute inset-0 bg-black/30 pointer-events-none" />
  </div>
);

export default HOMEGIF;
