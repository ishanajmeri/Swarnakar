import React from 'react';

/**
 * Newsletter sign-up. There is no subscriber endpoint in the API yet, so the
 * form acknowledges the address locally rather than pretending to store it.
 */
class Newsletter extends React.Component {
  constructor(props) {
    super(props);
    this.state = { email: '', submitted: false };
  }

  onSubmit = event => {
    event.preventDefault();
    if (this.state.email) {
      this.setState({ submitted: true });
    }
  };

  render() {
    const { email, submitted } = this.state;

    return (
      <section className="mn-newsletter">
        <p className="mn-eyebrow">Stay in touch</p>
        <h2 className="mn-display">Subscribe to our Newsletter</h2>
        <p>New creations, private viewings and the stories behind the workshop.</p>

        <form className="mn-newsletter__form" onSubmit={this.onSubmit}>
          <input
            type="email"
            value={email}
            placeholder="Your email address"
            aria-label="Your email address"
            onChange={event => this.setState({ email: event.target.value })}
          />
          <button type="submit">Subscribe</button>
        </form>

        {submitted && <p className="mn-newsletter__note">Thank you — we will be in touch.</p>}
      </section>
    );
  }
}

export default Newsletter;
