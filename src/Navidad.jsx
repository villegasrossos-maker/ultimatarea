import './Navidad.css';
import { useState } from 'react';
import { Link, Routes, Route } from 'react-router-dom';

function Pag0() {
  return (
    <>
      <div className="card" style={{ width: '18rem' }}>
        <img src="public\navidad1.png" className="card-img-top" alt="..." />
        <div className="card-body">
          <p className="card-text">
           Navidad feliz
          </p>
        </div>
      </div>
      <div className="card" style={{ width: '18rem' }}>
        <img src="public\navidad.jpg" className="card-img-top" alt="..." />
        <div className="card-body">
          <p className="card-text">
            Celebramos Naviadad
          </p>
        </div>
      </div>
    </>
  );
}

function Pag1() {
  return (
    <>
        <div id="carouselExample" class="carousel slide">
            <div class="carousel-inner">
                <div class="carousel-item active">
                <img src="public\_˓ˎ୧˚∘˙˚•✰꧁ 𝑻ᨵׁׅׅ𝒕𝑎𝓵𝓵𝚢  𝐦𝚎 ꧂✰•˚˙∘˚୨ˏ˒_.jpg" class="w-100 h-100" alt="..."/>
                </div>
                <div class="carousel-item">
                <img src="public\Bendy’s Christmas_.jpg" class="h-100 w-100" alt="..."/>
                </div>
                <div class="carousel-item">
                <img src="public\merry chismaster!!.jpg" class="h-100 w-100" alt="..."/>
                </div>
            </div>
            <button class="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                <span class="visually-hidden">Previous</span>
            </button>
            <button class="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                <span class="carousel-control-next-icon" aria-hidden="true"></span>
                <span class="visually-hidden">Next</span>
            </button>
            </div>
                
    </>
  );
}

function Pag2() {
  return (
    <div>
      <div class="container text-center">
        <div class="row">
            <div class="col">
                <img src="public\_˓ˎ୧˚∘˙˚•✰꧁ 𝑻ᨵׁׅׅ𝒕𝑎𝓵𝓵𝚢  𝐦𝚎 ꧂✰•˚˙∘˚୨ˏ˒_.jpg" alt="" />
            </div>
            <div class="col">
                <img src="public\Bendy’s Christmas_.jpg" alt="" />
            </div>
            <div class="col">
                <img src="public\merry chismaster!!.jpg" alt="" />
            </div>
        </div>
        <div class="row">
            <div class="col">
                <img src="public\nav2.png" alt="" />
            </div>
            <div class="col">
                <img src="public\navidad.jpg" alt="" />
            </div>
            <div class="col">
                <img src="public\navidad1.png" alt="" />
            </div>
        </div>
    </div>
    </div>
  );
}

function Pag3() {
 
    const [contador, setContador]=useState(0);
    const sumar= () =>{
        setContador(contador + 1);
    }

    const restar= () =>{
        setContador(contador - 1);
    }

    return(
        <div>
            <h1>Contar regalos</h1>
            <h2>{contador}</h2>
            <button onClick={sumar}>
                Click para aumentar el contador
            </button>
             <button onClick={restar}>
                Click para restar el contador
            </button>
        </div>
    );
  
}

function Pag4() {
   return(
    <div>
        <div class="accordion mi-acordeon" id="accordionFlushExample">
        <div class="accordion-item">
            <h2 class="accordion-header">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseOne" aria-expanded="false" aria-controls="flush-collapseOne">
               <h2>Feliz Navidad a todos</h2>
            </button>
            </h2>
            <div id="flush-collapseOne" class="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
            <div class="accordion-body">Cancion clasica una</div>
            </div>
        </div>
        <div class="accordion-item">
            <h2 class="accordion-header">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseTwo" aria-expanded="false" aria-controls="flush-collapseTwo">
               <h1>Mi burrito sabanero</h1>
            </button>
            </h2>
            <div id="flush-collapseTwo" class="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
            <div class="accordion-body">Con mi burrito sabanero voy camino de belen</div>
            </div>
        </div>
        <div class="accordion-item">
            <h2 class="accordion-header">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseThree" aria-expanded="false" aria-controls="flush-collapseThree">
                <h2>Santa Clous llego a la ciudad</h2>
            </button>
            </h2>
            <div id="flush-collapseThree" class="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
            <div class="accordion-body">Un clasico navideño de todos los años</div>
            </div>
        </div>
        </div>
    </div>
   );
}

function Navidad() {
  return (
    <div className="padre">
      <div className="c1">
        <h1>Bienvenido</h1>
      </div>

      <div className="c2">
        <div className="m1"><Link to="/">pag1</Link></div>
        <div className="m2"><Link to="/pag1">pag2</Link></div>
        <div className="m3"><Link to="/pag2">pag3</Link></div>
        <div className="m4"><Link to="/pag3">pag4</Link></div>
        <div className="m5"><Link to="/pag4">pag5</Link></div>
      
      </div>

      
      <div className="c3">
        <Routes>
          <Route path="/" element={<Pag0 />} />
          <Route path="/pag1" element={<Pag1 />} />
          <Route path="/pag2" element={<Pag2 />} />
          <Route path="/pag3" element={<Pag3 />} />
          <Route path="/pag4" element={<Pag4 />} />
        
        </Routes>
      </div>

      <div className="c4">
        <a href="https://www.youtube.com/">NUESTRA RED PRINCIPAL</a>
      </div>

      <div className="c5"><h2>Shana Sol Villegas Rosso</h2></div>
    </div>
  );
}

export default Navidad;