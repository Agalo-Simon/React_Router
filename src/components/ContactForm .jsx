const ContactForm = ()=>{
  return(
    <div>
      <form >
        <input type="text" name="name" placeholder="name" />
        <br />
        <input type="email" name="email" placeholder="email" />
        <br />
        <input type="text" name="address" placeholder="address" />
        <br />
        <textarea name="message" placeholder="message"></textarea>
        <br />
        <button type="submit">submit</button>
      </form>
    </div>
  )
}
export default ContactForm;