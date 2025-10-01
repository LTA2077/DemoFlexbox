import "./styles.css" ;

export default function Bai2() {
  return (
    <div className="container">
      
      <div className="card">
        
        <div className="top">
          <span className="text"> SP1</span>
          <img alt="Hình ảnh sản phẩm 1" className="image" />
        </div>
        
        <div className="bottom">
          
          <div className="tien">100k</div>
          
          <div className="button">
            <span className="word">mua ngay</span>
          </div>
        
        </div>
      
      </div>
      
      
      <div className="card">
        
        <div className="top">
          <span className="text"> SP2</span>
          <img alt="Hình ảnh sản phẩm 2" className="image" />
        </div>
        
        <div className="bottom">
          
          <div className="tien">200k</div>
          
          <div className="button">
            <span className="word">mua ngay</span>
          </div>
        
        </div>
      
      </div>
      
      
      <div className="card">
        
        <div className="top">
          <span className="text"> SP3</span>
          <img alt="Hình ảnh sản phẩm 3" className="image" />
        </div>
        
        <div className="bottom">
          
          <div className="tien">300k</div>
          
          <div className="button">
            <span className="word">mua ngay</span>
          </div>
        
        </div>
      
      </div>
    
    </div>
  );
}
