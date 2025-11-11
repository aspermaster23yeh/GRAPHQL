const sgMail = require('@sendgrid/mail');

// Configurar la API Key de SendGrid
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

async function sendTaskCompletionEmail(taskId, taskName) {
  const msg = {
    to: 'semiroblesza@ittepic.edu.mx',
    from: 'semiroblesza@ittepic.edu.mx', // Cambiar por tu email verificado en SendGrid
    subject: `Tarea ${taskId} Completada`,
    text: `Completaste la tarea id: ${taskId}`,
    html: `<strong>Completaste la tarea id: ${taskId}</strong><br><br>
           <p>Nombre de la tarea: ${taskName}</p>
           <p>¡Felicidades por completar tu tarea!</p>`,
  };

  try {
    await sgMail.send(msg);
    console.log(`Email enviado para la tarea ${taskId}`);
    return true;
  } catch (error) {
    console.error('Error al enviar email:', error);
    if (error.response) {
      console.error('Error response:', error.response.body);
    }
    return false;
  }
}

module.exports = {
  sendTaskCompletionEmail
};
