import React, { useState, useEffect } from "react";
import "./RegisterPage.css";
import { registerSchema } from "./schemas/registerSchema";

function RegisterPage() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    birthDate: "",
    gender: "",
    ownExperienceLevel: "",
    ownPace: "",
    ownRegion: "",
    ownLanguages: [],
    ownHikeTypes: [],
  });
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [enums, setEnums] = useState({
    genderOptions: [],
    experienceLevels: [],
    paceOptions: [],
    regionOptions: [],
    languageOptions: [],
    hikeTypeOptions: [],
  });

  useEffect(() => {
    async function fetchEnums() {
      try {
        const [genders, exps, paces, regions, langs, hikes] = await Promise.all(
          [
            fetch("/v1/api/enums/gender").then((r) => r.json()),
            fetch("/v1/api/enums/experience-level").then((r) => r.json()),
            fetch("/v1/api/enums/pace").then((r) => r.json()),
            fetch("/v1/api/enums/region").then((r) => r.json()),
            fetch("/v1/api/enums/language").then((r) => r.json()),
            fetch("/v1/api/enums/hike-type").then((r) => r.json()),
          ]
        );
        setEnums({
          genderOptions: genders,
          experienceLevels: exps,
          paceOptions: paces,
          regionOptions: regions,
          languageOptions: langs,
          hikeTypeOptions: hikes,
        });
      } catch (e) {
        setMessage("Failed to load form options");
      }
    }
    fetchEnums();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      setForm((prev) => ({
        ...prev,
        [name]: checked
          ? [...prev[name], value]
          : prev[name].filter((v) => v !== value),
      }));
    } else {
      setForm((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setFieldErrors({});

    // Zod validation
    const result = registerSchema.safeParse(form);
    if (!result.success) {
      const errors = {};
      result.error.errors.forEach((err) => {
        errors[err.path[0]] = err.message;
      });
      setFieldErrors(errors);
      setMessage("Please fix the highlighted errors.");
      return;
    }

    try {
      const response = await fetch("/v1/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
        }),
      });
      if (response.ok) {
        setMessage("Registration successful! You can now log in.");
      } else if (response.status === 409) {
        // Email already exists (UserAlreadyExistException)
        const err = await response.json();
        setFieldErrors({ email: err.message || "Email already exists" });
        setMessage("Please fix the highlighted errors.");
      } else {
        const err = await response.json();
        if (err.message) {
          setMessage("Registration failed: " + err.message);
        } else {
          setMessage("Registration failed: Unknown error");
        }
      }
    } catch (error) {
      setMessage("Error: " + error.message);
    }
  };

  return (
    <div className="register-container">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            value={form.firstName}
            onChange={handleChange}
            className="form-control"
          />
          {fieldErrors.firstName && (
            <div className="error-message">{fieldErrors.firstName}</div>
          )}
        </div>

        <div className="form-group">
          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={form.lastName}
            onChange={handleChange}
            className="form-control"
          />
          {fieldErrors.lastName && (
            <div className="error-message">{fieldErrors.lastName}</div>
          )}
        </div>

        <div className="form-group">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="form-control"
          />
          {fieldErrors.email && (
            <div className="error-message">{fieldErrors.email}</div>
          )}
        </div>

        <div className="form-group">
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="form-control"
          />
          {fieldErrors.password && (
            <div className="error-message">{fieldErrors.password}</div>
          )}
        </div>

        <div className="form-group">
          <label className="label">Birth Date:</label>
          <input
            type="date"
            name="birthDate"
            value={form.birthDate}
            onChange={handleChange}
            className="form-control"
          />
          {fieldErrors.birthDate && (
            <div className="error-message">{fieldErrors.birthDate}</div>
          )}
        </div>

        <div className="form-group">
          <label className="label">Gender:</label>
          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
            className="form-control"
          >
            <option value="">Select Gender</option>
            {enums.genderOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {fieldErrors.gender && (
            <div className="error-message">{fieldErrors.gender}</div>
          )}
        </div>

        <div className="form-group">
          <label className="label">Experience Level:</label>
          <select
            name="ownExperienceLevel"
            value={form.ownExperienceLevel}
            onChange={handleChange}
            className="form-control"
          >
            <option value="">Select Experience</option>
            {enums.experienceLevels.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {fieldErrors.ownExperienceLevel && (
            <div className="error-message">
              {fieldErrors.ownExperienceLevel}
            </div>
          )}
        </div>

        <div className="form-group">
          <label className="label">Pace:</label>
          <select
            name="ownPace"
            value={form.ownPace}
            onChange={handleChange}
            className="form-control"
          >
            <option value="">Select Pace</option>
            {enums.paceOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {fieldErrors.ownPace && (
            <div className="error-message">{fieldErrors.ownPace}</div>
          )}
        </div>

        <div className="form-group">
          <label className="label">Region you are located in:</label>
          <select
            name="ownRegion"
            value={form.ownRegion}
            onChange={handleChange}
            className="form-control"
          >
            <option value="">Select Region</option>
            {enums.regionOptions.map((opt) => (
              <option key={opt.name} value={opt.name}>
                {opt.displayName}
              </option>
            ))}
          </select>
          {fieldErrors.ownRegion && (
            <div className="error-message">{fieldErrors.ownRegion}</div>
          )}
        </div>

        <div className="form-group">
          <label className="label">Languages you speak:</label>
          <div className="checkbox-group">
            {enums.languageOptions.map((opt) => (
              <label key={opt} className="checkbox-label">
                <input
                  type="checkbox"
                  name="ownLanguages"
                  value={opt}
                  checked={form.ownLanguages.includes(opt)}
                  onChange={handleChange}
                />
                {opt}
              </label>
            ))}
          </div>
          {fieldErrors.ownLanguages && (
            <div className="error-message">{fieldErrors.ownLanguages}</div>
          )}
        </div>

        <div className="form-group">
          <label className="label">Hike Types:</label>
          <div className="checkbox-group">
            {enums.hikeTypeOptions.map((opt) => (
              <label key={opt} className="checkbox-label">
                <input
                  type="checkbox"
                  name="ownHikeTypes"
                  value={opt}
                  checked={form.ownHikeTypes.includes(opt)}
                  onChange={handleChange}
                />
                {opt}
              </label>
            ))}
          </div>
          {fieldErrors.ownHikeTypes && (
            <div className="error-message">{fieldErrors.ownHikeTypes}</div>
          )}
        </div>

        <button type="submit" className="submit-button">
          Register
        </button>
      </form>
      {message && <div className="message">{message}</div>}
    </div>
  );
}

export default RegisterPage;
