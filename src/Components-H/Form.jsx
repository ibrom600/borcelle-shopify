const Form = () => {
  return (
    <div className="" data-aos="zoom-out-left" data-aos-delay="500">
      <form>
        <div className="frm back-W">
          <p className="txt2 mb-2">Send quote to suppliers</p>
          <div className="in">
            <input
              type="text"
              className="form-control"
              placeholder="What item you need?"
            />
          </div>
          <div className="in">
            <textarea
              className="form-control"
              rows={4}
              name=""
              id=""
              placeholder="Type more details"
            ></textarea>
          </div>
          <div className="d-flex gap-3 in">
            <div>
              <input
                type="text"
                className="form-control"
                placeholder="Quantity"
              />
            </div>
            <div>
              <select className="form-select" name="" id="">
                <option value="" selected>
                  Pcs
                </option>
                <option value="">trhb</option>
                <option value="">ewrge</option>
              </select>
            </div>
          </div>
          <button type="button" className="btn3">
            Send inquiry
          </button>
        </div>
      </form>
    </div>
  );
};

export default Form;
