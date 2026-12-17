function Main() {
  return (
    <main>
      <h1 className="name">Laura Smith</h1>
      <p className="title">Frontend Developer</p>
      <small>laurasmith.website</small>
      <div className="contact">
        <button className="btn btn-email">
          <i className="fa-solid fa-envelope"></i> Email
        </button>
        <button className="btn btn-linkedin">
          <i className="fa-brands fa-linkedin"></i> LinkedIn
        </button>
      </div>

      <section className="about">
        <h2>About</h2>
        <p>
          I am a frontend developer with a particular interest in making things
          simple and automating daily tasks. I try to keep up with security and
          best practices, and am always looking for new things to learn.
        </p>
      </section>
      <section className="interests">
        <h2>Interests</h2>
        <p>
          Food expert. Music scholar. Reader. Internet fanatic. Bacon buff.
          Entrepreneur. Travel geek. Pop culture ninja. Coffee fanatic.
        </p>
      </section>
    </main>
  );
}

export default Main;
