const deployButton = document.getElementById("deployButton");
const statusText = document.getElementById("status");

deployButton.addEventListener("click", () => {
  statusText.textContent = "📦 Subiendo aplicación a la nube...";
  deployButton.disabled = true;

  setTimeout(() => {
    statusText.textContent = "☁️ Desplegando entorno (simulación de AWS Elastic Beanstalk)...";
  }, 2000);

  setTimeout(() => {
    statusText.textContent = "✅ Despliegue completado. Tu aplicación está disponible en la nube.";
    deployButton.disabled = false;
  }, 5000);
});
