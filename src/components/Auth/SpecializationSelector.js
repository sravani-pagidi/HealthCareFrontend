
const SpecializationSelector = ({ value, onChange }) => (
  <div className="input-group">
    <label htmlFor="specialization">🩺 Select Specialization</label>
    <select
      id="specialization"
      value={value}
      onChange={onChange}
      required
    >
      <option value="">-- Choose Specialization --</option>
      <option value="Cardiologist">Cardiologist</option>
      <option value="Dentist">Dentist</option>
      <option value="Neurologist">Neurologist</option>
      <option value="Pediatrician">Pediatrician</option>
      <option value="Orthopedic Surgeon">Orthopedic Surgeon</option>
      <option value="Dermatologist">Dermatologist</option>
    </select>
  </div>
);

export default SpecializationSelector;
