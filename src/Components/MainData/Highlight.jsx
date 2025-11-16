import HighlightBox from "./HighlightBox";

const Highlight = () => {
  return (
    <div className="flex  flex-col gap-10">
      <div className="">
        <h1 className="text-2xl font-semibold">Today Highlights</h1>
      </div>
      <div className="grid grid-cols-3 grid-rows-2 w-auto gap-6">
        <HighlightBox  title='Uv Index' temperature='0'/>
        <HighlightBox title='Uv Index' temperature='0'/>
        <HighlightBox title='Uv Index' temperature='0'/>
        <HighlightBox title='Uv Index' temperature='0'/>
        <HighlightBox title='Uv Index' temperature='0'/>
        <HighlightBox title='Uv Index' temperature='0'/>
      </div>
    </div>
  );
};

export default Highlight;
