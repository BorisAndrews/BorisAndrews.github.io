---
title: "Helicity-preserving finite element discretization for magnetic relaxation"
permalink: /publications/parker/
description: "An energy- and helicity-preserving finite element discretization of the magneto-frictional system, for investigating the Parker conjecture. With Mingdong He, Patrick Farrell and Kaibo Hu (SISC, 2026)."
image:
  path: /publications/parker/assets/img/corona.jpg
  alt: "The solar corona during a total eclipse"
twitter:
  card: summary_large_image
---

# HELICITY-PRESERVING FINITE ELEMENT DISCRETIZATION FOR MAGNETIC RELAXATION

- {% include collaborators/mingdong/short.md %}
- {% include collaborators/patrick/short.md %}
- {% include collaborators/kaibo/short.md %}
- Boris Andrews
{: .byline}

- NOV.2025 ([arXiv](https://doi.org/10.48550/arXiv.2501.11654))<span class="page-preview"><img src="/assets/img/pages/parker.webp" alt="" loading="lazy"></span>
- APR.2026 ([SISC](https://doi.org/10.1137/25M1727540))<span class="page-preview"><img src="/assets/img/pages/parker.webp" alt="" loading="lazy"></span>
{: .pub-dates}

{% include highlight-box.md %}
<div class="highlight-box" onclick="window.location.href='https://doi.org/10.1137/25M1727540';"><b>
    CHECK OUT IN SISC!
</b></div>

> *[...] This work presents an **energy- and helicity-preserving** finite element discretization for the **magneto-frictional system** for investigating the **Parker conjecture**. The algorithm **preserves a discrete version of the topological barrier** and a discrete Arnold inequality. [...] Numerical experiments demonstrate that **helicity preservation is crucial** in obtaining **physically meaningful simulations** of magnetic relaxation [...]*

{% include reveal-box.md %}
<div class="reveal-box" onclick="var details = this.querySelector('.details'); details.style.display = (details.style.display === 'block') ? 'none' : 'block';">
    <b>FULL ABSTRACT</b>
    <div class="details">
        The Parker conjecture, which explores whether magnetic fields in perfectly conducting plasmas can develop tangential discontinuities during magnetic relaxation, remains an open question in astrophysics.
        Helicity conservation provides a topological barrier during relaxation, preventing topologically nontrivial initial data relaxing to trivial solutions;
        preserving this mechanism discretely over long time periods is therefore crucial for numerical simulation. <br><br>
        This work presents an energy- and helicity-preserving finite element discretization for the magneto-frictional system for investigating the Parker conjecture.
        The algorithm preserves a discrete version of the topological barrier and a discrete Arnold inequality.
        We also propose extensions of the notion of helicity and the Arnold inequality to certain kinds of topologically nontrivial domains.
        Numerical experiments demonstrate that helicity preservation is crucial in obtaining physically meaningful simulations of magnetic relaxation, providing an example where structure-preserving schemes are necessary.
    </div>
</div>

The results of this work are, to me, *tremendously exciting*.
They demonstrate how vital it is, when designing a numerical simulation, that you **preserve your conservation and dissipation laws** from the continuous level to the discrete.

*Magnetic relaxation* is the process by which a magnetic or **magnetohydrodynamic (MHD)** system **converges to its equilibrium/steady state**.
These systems are typically long-duration, large-scale plasmas (e.g. the Sun, in particular its corona visible in the photo below) or liquid metals (e.g. the Earth's core).

![solar_corona](assets/img/corona.jpg)

In this work, we develop **accurate numerical simulations** for a certain **magnetic relaxation** model: *the magneto-frictional equations*.

<div class="reveal-box" onclick="var details = this.querySelector('.details'); details.style.display = (details.style.display === 'block') ? 'none' : 'block';">
    <b>MAGNETO-FRICTIONAL EQUATIONS</b>
    <div class="details">
        \[
            \dot{\mathbf{B}} + \mathrm{curl}\,\mathbf{E} = \mathbf{0},  \\
            \mathbf{E} + \mathbf{u}\times\mathbf{B} = \mathbf{0},  \\
            \mathbf{j} = \mathrm{curl}\,\mathbf{B},  \\
            \mathbf{u} = \mathbf{j}\times\mathbf{B},
        \]
        where \(\mathbf{E}, \mathbf{B}\) are the electric and magnetic fields (respectively) and \(\mathbf{u}, \mathbf{j}\) are the fluid's internal velocity and current (respectively).
    </div>
</div>

The magneto-frictional equations **conserve** a quantity called the *helicity*, \\(\mathcal{H}\\), and **dissipate** a quantity called the *energy*, \\(\mathcal{E}\\).

<div class="reveal-box" onclick="var details = this.querySelector('.details'); details.style.display = (details.style.display === 'block') ? 'none' : 'block';">
    <b>DEFINITIONS FOR \(\mathcal{H}, \mathcal{E}\)</b>
    <div class="details">
        \[
            \mathcal{H} \coloneqq \int\mathbf{A}\cdot\mathbf{B},  \qquad
            \mathcal{E} \coloneqq \int\mathbf{B}\cdot\mathbf{B},
        \]
        where \(\mathbf{A}\) is the magnetic potential satisfying \(\mathbf{B} = \mathrm{curl}\,\mathbf{A}\).
    </div>
</div>

If \\(\mathcal{E}\\) ever hits \\(0\\), the system has necessarily relaxed to a *trivial steady state*, i.e. the magnetic field has simply vanished everywhere.
The interest thing however is that **this should never be the case**. <br>
A simple inequality, the *Arnold inequality*, says that \\(\mathcal{E}\\) **can not pass below a certain multiple of** \\(\mathcal{H}\\);
since \\(\mathcal{H}\\) is constant, this means \\(\mathcal{E}\\) can never reach \\(0\\).
In the equilibrium state therefore, the **magnetic field should not vanish**.

<div class="reveal-box" onclick="var details = this.querySelector('.details'); details.style.display = (details.style.display === 'block') ? 'none' : 'block';">
    <b>FUN TOPOLOGICAL DIVERSION</b>
    <div class="details">
        This has a neat <em>topological</em> interpretation!
        The helicity \(\mathcal{H}\) can be interpreted as a continuous analogue of an idea from <b>knot theory</b>: the <em>linking number</em>.
        This represents the number of times a pair of loops winds around each other (1, 2, 3 in the image below). <br><br>
        <img src="assets/img/linking.jpeg" alt="linking_numbers"><br><br>
        Essentially, \(\mathcal{H}\) quantifies how <b>knotted</b> the intial magnetic field is.
        The conservation of \(\mathcal{H}\) implies that magnetic relaxation <b>cannot untie these knots</b>. <br>
        It should <b>loosen them</b>, but <b>never untie them</b>.
    </div>
</div>

While these structures exist on the continuous level, they are not necessarily preserved in any old simulation.
In particular, **existing numerical schemes typically do not conserve** \\(\mathcal{H}\\). <br>
In our work, we construct a numerical scheme that **conserves** \\(\mathcal{H}\\) **exactly**;
you can compare our scheme (solid red lines) with the typical scheme (dashed blue line) in which \\(\mathcal{H}\\) dissipates to \\(0\\) in the figure below.
Together with the Arnold inequality, this ensures \\(\mathcal{E}\\) cannot decay to \\(0\\)...

![sp_laws](assets/img/sp_laws.jpeg)

...and that the **computed magnetic field will not artificially vanish**!

![field_lines](assets/img/field_lines.jpeg)

I'd like to conclude this by emphasising:
*this is essentially the **first magnetic relaxation simulation that does not artificially dissipate to nothing***. <br>
This means it's the first that can be used to investigate these equations' long-term behaviour.
The *Parker conjecture* supposes that ideal magnetic relaxation may develop tangential discontinuities;
our scheme should prove vital for numerical investigations into its validity.

We hope our work can both **motivate the use of conservative/structure-preserving integrators**, and introduce **numerical discretisations** as a valid tool for **investigations into the Parker conjecture**.

<div class="highlight-box" onclick="window.location.href='https://arxiv.org/abs/2501.11654';"><b>
    CHECK OUT ON ARXIV!
</b></div>

*We would all gladly discuss it further!*
- <a href="mailto:mingdong.he@maths.ox.ac.uk">mingdong.he@maths.ox.ac.uk</a>
- <a href="mailto:patrick.farrell@maths.ox.ac.uk">patrick.farrell@maths.ox.ac.uk</a>
- <a href="mailto:kaibo.hu@ed.ac.uk">kaibo.hu@ed.ac.uk</a>
- <a href="mailto:boris.andrews@maths.ox.ac.uk">boris.andrews@maths.ox.ac.uk</a>

## VIDEOS

You can find some discussion of this work in Patrick's **Langtangen Seminar** (APR.2025) at [Simula](https://www.simula.no/), on our [earlier more general work on geometric numerical integrators](/publications/sp-integrators-a/), below:

{% include video-container.md %}
<div class="video-container">
    <iframe src="https://www.youtube.com/embed/wfFcZsxicw0" frameborder="0" allowfullscreen></iframe>
</div><br>

## RELATED WORKS

This scheme can be viewed as a **special case of my previous work** with {% include collaborators/patrick/short.md %}, on [general constructions for conservative finite element integrators](/publications/sp-integrators-a/).

<!-- ## RELATED OPEN PROBLEMS

{% include open-problems/title.md %}
{% include open-problems/all/5-field.md %}
{% include open-problems/all/compressible-mhd.md %}
-->

## CO-AUTHORS

<div class="collab-card" markdown="1">

### {% include collaborators/mingdong/full.md %}

</div>

<div class="collab-card" markdown="1">

### {% include collaborators/patrick/full.md %}

</div>

<div class="collab-card" markdown="1">

### {% include collaborators/kaibo/full.md %}

</div>

## TALKS

{% include timeline.md %}

<div class="timeline">
  <div class="outer">
    <div class="card">
      <div class="info">
        <h3 class="title">2027</h3>
        <p><ul>
          <li data-date="2027-07-12">ICIAM, <em>The Hague, Netherlands</em></li>
        </ul></p>
      </div>
    </div>
    <div class="card">
      <div class="info">
        <h3 class="title">2025</h3>
        <p><ul>
          <li>ECCOMAS MFET, <em>Aachen, Germany</em></li>
          <li>ACOMEN, <em>Ghent University</em></li>
          <li>ACM Colloquium, <em>University of Edinburgh & Heriot-Watt Unversity</em></li>
          <li>METHODS Group Seminar, <em>Brown University</em></li>
        </ul></p>
      </div>
    </div>
  </div>
</div>
