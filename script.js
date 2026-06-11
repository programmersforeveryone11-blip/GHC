document.addEventListener('DOMContentLoaded', ()=> {
        const menuBtn=document.getElementById('menuBtn');
        const dropdownMenu=document.getElementById('dropdownMenu');

        // Función para mostrar/ocultar el menú hamburguesa
        menuBtn.addEventListener('click', (e)=> {
                e.stopPropagation();
                dropdownMenu.classList.toggle('hidden');
                dropdownMenu.classList.toggle('show');
            });

        // Cerrar el menú si se hace click fuera
        document.addEventListener('click', ()=> {
                dropdownMenu.classList.add('hidden');
                dropdownMenu.classList.remove('show');
            });
    });

// Datos de los platos actualizados con los nombres correctos
const platosData= {
    modalChipichipi: {
        title: "Consomé de Chipichipi",
            desc: "Un clásico de las costas de Anzoátegui. Este caldo concentrado se elabora con chipichipis frescos, ají dulce y cilantro. Es famoso por su sabor intenso y propiedades energizantes.",
            img: "comiiida.jpg"
    }

    ,
    modalCarneEnVara: {
        title: "Carne en Vara",
            desc: "Tradición de Monagas. Carne de res ensartada en varas de madera y asada lentamente a la leña, servida tradicionalmente con yuca y guasacaca.",
            img: "comiiida.jpg"
    }

    ,
    modalPastelChucho: {
        title: "Pastel de Chucho",
            desc: "El plato estrella de Sucre. Una combinación perfecta de guiso de cazón o chucho con capas de plátano maduro frito y queso, logrando un equilibrio entre dulce y salado.",
            img: "https://images.unsplash.com/photo-1588665048208-41076f7f2b18?auto=format&fit=crop&q=80&w=800"
    }
}

;

function openModal(platoKey) {
    const data=platosData[platoKey];
    document.getElementById('modalTitle').innerText=data.title;
    document.getElementById('modalDesc').innerText=data.desc;
    document.getElementById('modalImg').src=data.img;

    document.getElementById('platoModal').classList.remove('hidden');

    setTimeout(()=> {
            document.getElementById('platoModal').classList.add('show');
        }

        , 10);
}

function closeModal() {
    document.getElementById('platoModal').classList.remove('show');

    setTimeout(()=> {
            document.getElementById('platoModal').classList.add('hidden');
        }

        , 300);
}

// Cerrar si tocan fuera del cuadro blanco
window.onclick=function(event) {
    const modal=document.getElementById('platoModal');

    if (event.target==modal) {
        closeModal();
    }
}