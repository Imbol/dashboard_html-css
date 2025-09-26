window.onload = function () {
  // Gráfico de puntos entregados
  const puntosEntregados = document
    .getElementById("puntosEntregados")
    .getContext("2d");

  const dataPuntos = {
    labels: [
      "7/12",
      "8/12",
      "9/12",
      "10/12",
      "11/12",
      "12/12",
      "13/12",
      "14/12",
    ],
    datasets: [
      {
        label: "Puntos entregados",
        data: [120, 200, 240, 180, 340, 280, 240, 280, 310, 280, 350],
        borderColor: "#8B5CF6",
        backgroundColor: "transparent",
        borderWidth: 4,
        fill: false,
        tension: 0.1,
        pointBackgroundColor: "#8B5CF6",
        pointBorderColor: "#8B5CF6",
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBorderWidth: 0,
      },
    ],
  };

  const configPuntos = {
    type: "line",
    data: dataPuntos,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          backgroundColor: "rgba(0,0,0,0.8)",
          titleColor: "white",
          bodyColor: "white",
          cornerRadius: 6,
          displayColors: false,
          callbacks: {
            title: function (context) {
              return context[0].label;
            },
            label: function (context) {
              return `${context.parsed.y} puntos`;
            },
          },
        },
      },
      scales: {
        x: {
          grid: {
            display: true,
            color: "rgba(0,0,0,0.08)",
            borderDash: [1, 1],
          },
          border: {
            display: false,
          },
          ticks: {
            color: "#999",
            font: {
              size: 12,
            },
          },
        },
        y: {
          min: 0,
          max: 400,
          ticks: {
            stepSize: 100,
            color: "#999",
            font: {
              size: 12,
            },
            callback: function (value) {
              return value;
            },
          },
          grid: {
            display: true,
            color: "rgba(0,0,0,0.08)",
            borderDash: [1, 1],
          },
          border: {
            display: false,
          },
        },
      },
      elements: {
        point: {
          hoverBackgroundColor: "#8B5CF6",
          hoverBorderColor: "#8B5CF6",
        },
      },
      interaction: {
        intersect: false,
        mode: "index",
      },
    },
  };

  const chartPuntos = new Chart(puntosEntregados, configPuntos);

  // Gráfico de visitas por genero
  const visitaGenero = document.getElementById("visitaGenero").getContext("2d");

  const dataGenero = {
    labels: [
      "Lunes",
      "Martes",
      "Miércoles",
      "Jueves",
      "Viernes",
      "Sábado",
      "Domingo",
    ],
    datasets: [
      {
        label: "Hombres",
        data: [8.5, 8.3, 9.2, 10.8, 9.5, 10.2, 11.0],
        borderColor: "#2563EB",
        backgroundColor: "transparent",
        borderWidth: 3,
        fill: false,
        tension: 0,
        pointBackgroundColor: "#2563EB",
        pointBorderColor: "#2563EB",
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBorderWidth: 0,
      },
      {
        label: "Mujeres",
        data: [6.2, 7.4, 7.1, 8.2, 7.0, 9.4, 9.8],
        borderColor: "#EC4899",
        backgroundColor: "transparent",
        borderWidth: 3,
        fill: false,
        tension: 0,
        pointBackgroundColor: "#EC4899",
        pointBorderColor: "#EC4899",
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBorderWidth: 0,
      },
    ],
  };

  const configGenero = {
    type: "line",
    data: dataGenero,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          backgroundColor: "rgba(0,0,0,0.8)",
          titleColor: "white",
          bodyColor: "white",
          cornerRadius: 6,
          displayColors: true,
          callbacks: {
            title: function (context) {
              return context[0].label;
            },
            label: function (context) {
              const hours = Math.floor(context.parsed.y);
              const minutes = Math.round((context.parsed.y - hours) * 60);
              const timeString =
                minutes === 0
                  ? `${hours}:00 pm`
                  : `${hours}:${minutes.toString().padStart(2, "0")} pm`;
              return `${context.dataset.label}: ${timeString}`;
            },
          },
        },
      },
      scales: {
        x: {
          grid: {
            display: true,
            color: "rgba(0,0,0,0.1)",
            borderDash: [1, 1],
          },
          border: {
            display: false,
          },
          ticks: {
            color: "#999",
            font: {
              size: 12,
            },
          },
        },
        y: {
          min: 5,
          max: 11,
          ticks: {
            stepSize: 1,
            color: "#999",
            font: {
              size: 12,
            },
            callback: function (value) {
              return `${Math.floor(value)}:00 pm`;
            },
          },
          grid: {
            display: true,
            color: "rgba(0,0,0,0.1)",
            borderDash: [1, 1],
          },
          border: {
            display: false,
          },
        },
      },
      elements: {
        point: {
          hoverBackgroundColor: function (context) {
            return context.dataset.borderColor;
          },
          hoverBorderColor: function (context) {
            return context.dataset.borderColor;
          },
        },
      },
      interaction: {
        intersect: false,
        mode: "index",
      },
    },
  };

  const chartGenero = new Chart(visitaGenero, configGenero);

//* GRAFICO COIN IN VS FIDELIZACION
  // Datos simulados basados en la imagen
  const cantidadTotalFidelizacion = 42500000; // $42.5M
  const cantidadCoinin = 15500000; // Aproximadamente 60%
  const cantidadFidelizacion = 27000000; // Aproximadamente 40%

  // Calcular porcentajes
  const porcentajeCoinin = Math.round((cantidadCoinin / cantidadTotalFidelizacion) * 100);
  const porcentajeFidelizacion = Math.round((cantidadFidelizacion / cantidadTotalFidelizacion) * 100);

  // Función para formatear números
  function formatCurrencyCoinin(amount) {
    if (amount >= 1000000) {
      return "$" + (amount / 1000000).toFixed(1) + "M";
    } else if (amount >= 1000) {
      return "$" + (amount / 1000).toFixed(0) + "K";
    } else {
      return "$" + amount.toLocaleString();
    }
  }

  // Función para animar los valores
  function animateValueCoinin(elementId, start, end, duration, formatter) {
    const element = document.getElementById(elementId);
    const startTime = performance.now();

    function updateValueCoinin(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const currentValue = start + (end - start) * progress;
      element.textContent = formatter(currentValue);

      if (progress < 1) {
        requestAnimationFrame(updateValueCoinin);
      }
    }

    requestAnimationFrame(updateValueCoinin);
  }

  // Función para animar la barra de progreso
  function animateProgressBarCoinin() {
    const progresoCoinin = document.getElementById("progresoCoinin");
    const progresoFidelizacion = document.getElementById("progresoFidelizacion");

    // Animar después de un pequeño delay
    setTimeout(() => {
      progresoCoinin.style.width = porcentajeCoinin + "%";
      progresoFidelizacion.style.width = porcentajeFidelizacion + "%";
    }, 200);
  }

  // Inicializar animaciones
  function initializeChartCoinin() {
    // Animar montos
    animateValueCoinin("cantidadTotalFidelizacion", 0, cantidadTotalFidelizacion, 1800, formatCurrencyCoinin);
    animateValueCoinin("cantidadCoinin", 0, cantidadCoinin, 1500, formatCurrencyCoinin);
    animateValueCoinin("cantidadFidelizacion", 0, cantidadFidelizacion, 1500, formatCurrencyCoinin);

    // Animar porcentajes
    animateValueCoinin(
      "porcentajeCoinin",
      0,
      porcentajeCoinin,
      1500,
      (val) => Math.round(val) + "%"
    );
    animateValueCoinin(
      "porcentajeFidelizacion",
      0,
      porcentajeFidelizacion,
      1500,
      (val) => Math.round(val) + "%"
    );

    // Animar barra de progreso
    animateProgressBarCoinin();
  }

  initializeChartCoinin();



  //* GRAFICO COIN IN POR GENERO
  // Datos simulados basados en la imagen
  const cantidadTotalGenero = 42500000; // $42.5M
  const cantidadHombre = 25500000; // Aproximadamente 60%
  const cantidadMujer = 17000000; // Aproximadamente 40%

  // Calcular porcentajes
  const porcentajeHombre = Math.round((cantidadHombre / cantidadTotalGenero) * 100);
  const porcentajeMujer = Math.round((cantidadMujer / cantidadTotalGenero) * 100);

  // Función para formatear números
  function formatCurrencyGenero(amount) {
    if (amount >= 1000000) {
      return "$" + (amount / 1000000).toFixed(1) + "M";
    } else if (amount >= 1000) {
      return "$" + (amount / 1000).toFixed(0) + "K";
    } else {
      return "$" + amount.toLocaleString();
    }
  }

  // Función para animar los valores
  function animateValueGenero(elementId, start, end, duration, formatter) {
    const element = document.getElementById(elementId);
    const startTime = performance.now();

    function updateValueGenero(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const currentValue = start + (end - start) * progress;
      element.textContent = formatter(currentValue);

      if (progress < 1) {
        requestAnimationFrame(updateValueGenero);
      }
    }

    requestAnimationFrame(updateValueGenero);
  }

  // Función para animar la barra de progreso
  function animateProgressBarGenero() {
    const progresoHombre = document.getElementById("progresoHombre");
    const progresoMujer = document.getElementById("progresoMujer");

    // Animar después de un pequeño delay
    setTimeout(() => {
      progresoHombre.style.width = porcentajeHombre + "%";
      progresoMujer.style.width = porcentajeMujer + "%";
    }, 200);
  }

  // Inicializar animaciones
  function initializeChartGenero() {
    // Animar montos
    animateValueGenero("cantidadTotalGenero", 0, cantidadTotalGenero, 1800, formatCurrencyGenero);
    animateValueGenero("cantidadHombre", 0, cantidadHombre, 1500, formatCurrencyGenero);
    animateValueGenero("cantidadMujer", 0, cantidadMujer, 1500, formatCurrencyGenero);

    // Animar porcentajes
    animateValueGenero(
      "porcentajeHombre",
      0,
      porcentajeHombre,
      1500,
      (val) => Math.round(val) + "%"
    );
    animateValueGenero(
      "porcentajeMujer",
      0,
      porcentajeMujer,
      1500,
      (val) => Math.round(val) + "%"
    );

    // Animar barra de progreso
    animateProgressBarGenero();
  }
 
  initializeChartGenero();



  //* GRAFICO CONTADORES TOTALES
  const contadoresTotales = document
    .getElementById("contadoresTotales")
    .getContext("2d");

  const dataContadores = {
    labels: ["Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado", "Domingo"],
    datasets: [
      {
        label: "Hora",
        data: [7, 11, 5, 10, 9, 8, 8],
        borderColor: "#2d8a45",
        backgroundColor: "rgba(45, 138, 69, 0.25)",
        borderWidth: 3,
        fill: true,
        tension: 0,
        pointBackgroundColor: "#2d8a45",
        pointBorderColor: "#2d8a45",
        pointRadius: 0,
        pointHoverRadius: 6,
        pointBorderWidth: 2,
      },
    ],
  };

  const configContadores = {
    type: "line",
    data: dataContadores,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          backgroundColor: "rgba(0,0,0,0.8)",
          titleColor: "white",
          bodyColor: "white",
          cornerRadius: 6,
          displayColors: false,
          callbacks: {
            title: function (context) {
              return context[0].label;
            },
            label: function (context) {
              const hours = Math.floor(context.parsed.y);
              const minutes = Math.round((context.parsed.y - hours) * 60);
              const timeString =
                minutes === 0
                  ? `${hours}:00 pm`
                  : `${hours}:${minutes.toString().padStart(2, "0")} pm`;
              return `${context.dataset.label}: ${timeString}`;
            },
          },
        },
      },
      scales: {
        x: {
          grid: {
            display: false,
          },
          border: {
            display: false,
          },
          ticks: {
            color: "#999",
            font: {
              size: 12,
            },
          },
        },
        y: {
          min: 1,
          max: 12,
          ticks: {
            // stepSize: 500,
            color: "#999",
            font: {
              size: 12,
            },
            callback: function (value) {
              return `${Math.floor(value)}:00 pm`;
            },
          },
          grid: {
            color: "rgba(0,0,0,0.05)",
            borderDash: [2, 2],
          },
          border: {
            display: false,
          },
        },
      },
      elements: {
        point: {
          hoverBackgroundColor: "#2d8a45",
          hoverBorderColor: "#2d8a45",
        },
      },
      interaction: {
        intersect: false,
        mode: "index",
      },
    },
  };

  const chartContadores = new Chart(contadoresTotales, configContadores); 


  //* GRAFICO COIN IN HORA

  const coininHora = document.getElementById("coinHora").getContext("2d");

  const dataCoinin = {
    labels: ["6:00pm", "7:00pm", "8:00pm", "9:00pm", "10:00pm", "11:00pm", "12:00pm"],
    datasets: [
      {
        label: "Valor",
        data: [6000, 2000, 4000, 9000, 1000, 3000, 7000],
        borderColor: "#2196F3",
        backgroundColor: "rgba(33, 150, 243, 0.25)",
        borderWidth: 3,
        fill: true,
        tension: 0,
        pointBackgroundColor: "#2196F3",
        pointBorderColor: "#2196F3",
        pointRadius: 0,
        pointHoverRadius: 6,
        pointBorderWidth: 2,
      },
    ],
  };

  const configCoinin = {
    type: "line",
    data: dataCoinin,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          backgroundColor: "rgba(0,0,0,0.8)",
          titleColor: "white",
          bodyColor: "white",
          cornerRadius: 6,
          displayColors: false,
          callbacks: {
            title: function (context) {
              return context[0].label;
            },
            // label: function (context) {
            //   const hours = Math.floor(context.parsed.y);
            //   const minutes = Math.round((context.parsed.y - hours) * 60);
            //   const timeString =
            //     minutes === 0
            //       ? `${hours}:00 pm`
            //       : `${hours}:${minutes.toString().padStart(2, "0")} pm`;
            //   return `${context.dataset.label}: ${timeString}`;
            // },
          },
        },
      },
      scales: {
        x: {
          grid: {
            display: false,
          },
          border: {
            display: false,
          },
          ticks: {
            color: "#999",
            font: {
              size: 12,
            },
          },
        },
        y: {
          min: 500,
          max: 10000,
          ticks: {
            stepSize: 500,
            color: "#999",
            font: {
              size: 12,
            },
            callback: function (value) {
              return value;
            },
          },
          grid: {
            color: "rgba(0,0,0,0.05)",
            borderDash: [2, 2],
          },
          border: {
            display: false,
          },
        },
      },
      elements: {
        point: {
          hoverBackgroundColor: "#2196F3",
          hoverBorderColor: "#2196F3",
        },
      },
      interaction: {
        intersect: false,
        mode: "index",
      },
    },
  };

  const chartCoinin = new Chart(coininHora, configCoinin); 


  //* GRAFICO MEJORES FABRICANTES

  const mejoresFabricantes = document
    .getElementById("mejoresFabricantes")
    .getContext("2d");

  const dataFabricantes = {
    labels: ["Clon", "Godfire", "GPG", "Poker", "Icarus", "MKS", "ML"],
    datasets: [
      {
        label: "Fabricantes",
        data: [3500, 3000, 2500, 2000, 1500, 1000, 500],
        backgroundColor: function (context) {
          // Destacar el viernes (índice 4) con verde más oscuro
          return context.dataIndex === 0
            ? "#009688"
            : "rgba(0, 150, 136, 0.50)";
        },
        borderColor: function (context) {
          return context.dataIndex === 0
            ? "#009688"
            : "rgba(0, 150, 136, 0.25)";
        },
        borderWidth: 0,
        borderRadius: 4,
        borderSkipped: false,
      },
    ],
  };

  const configFabricantes = {
    type: "bar",
    data: dataFabricantes,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          backgroundColor: "rgba(0,0,0,0.8)",
          titleColor: "white",
          bodyColor: "white",
          cornerRadius: 6,
          displayColors: false,
          callbacks: {
            title: function (context) {
              return context[0].label;
            },
            label: function (context) {
              return context.parsed.y + " puntos";
            },
          },
        },
      },
      scales: {
        x: {
          grid: {
            display: true,
            color: "rgba(0,0,0,0.05)",
            borderDash: [2, 2],
          },
          border: {
            display: false,
          },
          // ticks: {
          //     color: '#666',
          //     font: {
          //         size: 14,
          //         weight: '500'
          //     }
          // }
        },
        y: {
          min: 0,
          max: 3500,
          ticks: {
            stepSize: 500,
            color: "#999",
            font: {
              size: 12,
            },
            callback: function (value) {
              return value;
            },
          },
          grid: {
            display: true,
            color: "rgba(0,0,0,0.05)",
            borderDash: [2, 2],
          },
          border: {
            display: false,
          },
        },
      },
      elements: {
        bar: {
          borderRadius: 4,
        },
      },
      interaction: {
        intersect: false,
        mode: "index",
      },
    },
  };

  const chartFabricantes = new Chart(mejoresFabricantes, configFabricantes);

  // Ajustar altura del canvas
  mejoresFabricantes.canvas.style.height = "300px";

  //* GRAFICO MEJORES MODELOS

  const mejoresModelos = document
    .getElementById("mejoresModelos")
    .getContext("2d");

  const dataModelos = {
    labels: ["Clon", "Godfire", "GPG", "Poker", "Icarus", "MKS", "ML"],
    datasets: [
      {
        label: "Fabricantes",
        data: [3500, 3000, 2500, 2000, 1500, 1000, 500],
        backgroundColor: function (context) {
          // Destacar el viernes (índice 4) con verde más oscuro
          return context.dataIndex === 0
            ? "#F57C00"
            : "rgba(245, 124, 0, 0.50)";
        },
        borderColor: function (context) {
          return context.dataIndex === 0
            ? "#F57C00"
            : "rgba(245, 124, 0, 0.25)";
        },
        borderWidth: 0,
        borderRadius: 4,
        borderSkipped: false,
      },
    ],
  };

  const configModelos = {
    type: "bar",
    data: dataModelos,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          backgroundColor: "rgba(0,0,0,0.8)",
          titleColor: "white",
          bodyColor: "white",
          cornerRadius: 6,
          displayColors: false,
          callbacks: {
            title: function (context) {
              return context[0].label;
            },
            label: function (context) {
              return context.parsed.y + " puntos";
            },
          },
        },
      },
      scales: {
        x: {
          grid: {
            display: true,
            color: "rgba(0,0,0,0.05)",
            borderDash: [2, 2],
          },
          border: {
            display: false,
          },
          // ticks: {
          //     color: '#666',
          //     font: {
          //         size: 14,
          //         weight: '500'
          //     }
          // }
        },
        y: {
          min: 0,
          max: 3500,
          ticks: {
            stepSize: 500,
            color: "#999",
            font: {
              size: 12,
            },
            callback: function (value) {
              return value;
            },
          },
          grid: {
            display: true,
            color: "rgba(0,0,0,0.05)",
            borderDash: [2, 2],
          },
          border: {
            display: false,
          },
        },
      },
      elements: {
        bar: {
          borderRadius: 4,
        },
      },
      interaction: {
        intersect: false,
        mode: "index",
      },
    },
  };

  const chartModelos = new Chart(mejoresModelos, configModelos);


  // * GRAFICO HORA MAS CONCURRIDA

  // Datos del heatmap (simulando los valores de la imagen)
        const heatmapData = [
            { hour: '6:00 AM', values: [1, 1, 1, 1, 1, 1, 1] },
            { hour: '5:00 AM', values: [3, 2, 2, 2, 2, 2, 2] },
            { hour: '4:00 AM', values: [3, 1, 1, 1, 1, 1, 1] },
            { hour: '3:00 AM', values: [3, 2, 2, 2, 3, 3, 3] },
            { hour: '2:00 AM', values: [2, 2, 4, 2, 4, 4, 2] },
            { hour: '1:00 AM', values: [2, 2, 2, 7, 6, 6, 6] },
            { hour: '12:00 AM', values: [3, 2, 4, 7, 9, 9, 6] },
            { hour: '11:00 PM', values: [3, 2, 2, 7, 9, 9, 6] },
            { hour: '10:00 PM', values: [3, 2, 4, 7, 9, 9, 6] },
            { hour: '9:00 PM', values: [3, 2, 4, 6, 9, 9, 6] },
            { hour: '8:00 PM', values: [3, 2, 2, 6, 7, 7, 6] },
            { hour: '7:00 PM', values: [3, 3, 2, 2, 4, 4, 2] },
            { hour: '6:00 PM', values: [3, 3, 3, 3, 3, 3, 3] }
        ];

        // Función para obtener el color basado en el valor
        function getColor(value) {
            const colors = [
                '#84CC16', // Verde lima (1-2)
                '#22C55E', // Verde claro (3)
                '#EAB308', // Amarillo (4-5)
                '#F97316', // Naranja (6)
                '#EF4444', // Rojo (7-8)
                '#DC2626'  // Rojo oscuro (9-10)
            ];
            
            if (value <= 2) return colors[0];
            if (value === 3) return colors[1];
            if (value <= 5) return colors[2];
            if (value === 6) return colors[3];
            if (value <= 8) return colors[4];
            return colors[5];
        }

        // Crear el heatmap
        function createHeatmap() {
            const container = document.getElementById('heatmapContainer');
            const tooltip = document.getElementById('tooltip');
            
            heatmapData.forEach(row => {
                const rowDiv = document.createElement('div');
                rowDiv.className = 'heatmap-row';
                
                // Etiqueta de hora
                const timeLabel = document.createElement('div');
                timeLabel.className = 'time-label';
                timeLabel.textContent = row.hour;
                rowDiv.appendChild(timeLabel);
                
                // Contenedor de celdas
                const cellsContainer = document.createElement('div');
                cellsContainer.className = 'heatmap-cells';
                
                // Crear celdas para cada día
                row.values.forEach((value, dayIndex) => {
                    const cell = document.createElement('div');
                    cell.className = 'heatmap-cell';
                    cell.style.backgroundColor = getColor(value);
                    cell.dataset.value = value;
                    cell.dataset.hour = row.hour;
                    cell.dataset.day = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'][dayIndex];
                    
                    // Eventos de tooltip
                    cell.addEventListener('mouseenter', function(e) {
                        tooltip.textContent = `${this.dataset.day} ${this.dataset.hour}: ${this.dataset.value} Máquinas en Juego`;
                        tooltip.style.opacity = '1';
                    });
                    
                    cell.addEventListener('mousemove', function(e) {
                        tooltip.style.left = (e.pageX + 10) + 'px';
                        tooltip.style.top = (e.pageY - 30) + 'px';
                    });
                    
                    cell.addEventListener('mouseleave', function() {
                        tooltip.style.opacity = '0';
                    });
                    
                    cellsContainer.appendChild(cell);
                });
                
                rowDiv.appendChild(cellsContainer);
                container.appendChild(rowDiv);
            });
        }

        // Inicializar el heatmap
        createHeatmap();

};
