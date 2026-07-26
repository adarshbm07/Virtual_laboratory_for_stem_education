from flask import Flask, render_template, request, jsonify
import json, os

app = Flask(__name__)

# -----------------------------
# Progress JSON Setup
# -----------------------------
DATA_FILE = "data/progress.json"

def load_progress():
    """Load progress from JSON file or create/update default structure."""
    default = {
        "7": {"completed": 0, "total": 24, "quiz": "Not Attempted", "experiments": {}},
        "8": {"completed": 0, "total": 24, "quiz": "Not Attempted", "experiments": {}},
        "9": {"completed": 0, "total": 24, "quiz": "Not Attempted", "experiments": {}},
        "10": {"completed": 0, "total": 24, "quiz": "Not Attempted", "experiments": {}}
    }

    # If no file, create new one
    if not os.path.exists(DATA_FILE):
        os.makedirs("data", exist_ok=True)
        save_progress(default)
        return default

    # Load existing data
    with open(DATA_FILE, "r") as f:
        try:
            data = json.load(f)
        except json.JSONDecodeError:
            data = default

    # Update default structure if missing experiments or totals
    updated = False
    for cls, values in default.items():
        if cls not in data:
            data[cls] = values
            updated = True
        else:
            if "experiments" not in data[cls]:
                data[cls]["experiments"] = {}
                updated = True
            if data[cls]["total"] != values["total"]:
                data[cls]["total"] = values["total"]
                updated = True
            if "quiz" not in data[cls]:
                data[cls]["quiz"] = "Not Attempted"
                updated = True

    if updated:
        save_progress(data)

    return data

def save_progress(data):
    """Save progress back to JSON file."""
    with open(DATA_FILE, "w") as f:
        json.dump(data, f, indent=2)


# -----------------------------
# Main Pages
# -----------------------------
@app.route('/')
def home():
    progress = load_progress()
    return render_template('index.html', progress=progress)

@app.route('/class/<int:class_id>')
def class_page(class_id):
    progress = load_progress()
    return render_template(f'class{class_id}.html', progress=progress.get(str(class_id), {}))

@app.route('/experiment/<int:class_id>/<string:subject>/<string:exp_id>')
def experiment(class_id, subject, exp_id):
    """Render experiment page with existing progress"""
    progress = load_progress()
    exp_progress = progress.get(str(class_id), {}).get("experiments", {}).get(exp_id, "not_completed")
    return render_template(f'experiment_class{class_id}_{exp_id}.html',
                           class_id=class_id,
                           subject=subject,
                           exp_id=exp_id,
                           progress=exp_progress)


# -----------------------------
# Quiz Pages
# -----------------------------
@app.route('/quiz/<int:class_id>')
def quiz_page(class_id):
    return render_template(f'quiz_class{class_id}.html')


# -----------------------------
# Progress APIs
# -----------------------------
@app.route("/progress/<cls>")
def get_progress(cls):
    progress = load_progress()
    return jsonify(progress.get(cls, {}))

@app.route("/progress.json")
def get_all_progress():
    return jsonify(load_progress())

@app.route("/update_progress", methods=["POST"])
def update_progress():
    """
    Updates per-experiment progress and recalculates class completion.
    Expected JSON: {"class": 9, "experiment": "resonance_tube", "status": "completed"}
    """
    data = request.get_json()
    if not data:
        return jsonify({"error": "No data received"}), 400

    cls = str(data.get("class"))
    experiment = data.get("experiment")
    status = data.get("status", "completed")

    progress = load_progress()

    if cls not in progress:
        return jsonify({"error": "Invalid class"}), 400

    # Initialize experiments dictionary if not present
    if "experiments" not in progress[cls]:
        progress[cls]["experiments"] = {}

    # Update experiment progress
    progress[cls]["experiments"][experiment] = status

    # Update total completed count
    completed_count = sum(1 for exp in progress[cls]["experiments"].values() if exp == "completed")
    progress[cls]["completed"] = completed_count

    save_progress(progress)
    return jsonify({"status": "success", "class_progress": progress[cls]})


# -----------------------------
# Update Quiz Status
# -----------------------------
@app.route("/update_quiz", methods=["POST"])
def update_quiz():
    """
    Updates quiz status for a class.
    Expected JSON: {"class": 9, "quiz": "Attempted/Passed/Failed"}
    """
    data = request.get_json()
    if not data:
        return jsonify({"error":"No data received"}), 400

    cls = str(data.get("class"))
    quiz_status = data.get("quiz", "Not Attempted")

    progress = load_progress()

    if cls not in progress:
        return jsonify({"error":"Invalid class"}), 400

    progress[cls]["quiz"] = quiz_status
    save_progress(progress)
    return jsonify({"status":"success","class_progress":progress[cls]})


# -----------------------------
# Progress Report Page
# -----------------------------
@app.route('/progress')
def progress_report():
    """Render progress report page with data"""
    progress = load_progress()
    return render_template("progress.html", progress=progress)

# -----------------------------
# General Physics
# -----------------------------
@app.route('/experiment/physics/heating_effect')
def physics_heating_effect():
    return render_template('experiment_heating_effect.html')

@app.route('/experiment/physics/reflection')
def reflection_experiment():
    return render_template('experiment_reflection.html')

@app.route('/experiment/physics/conductors')
def conductors_experiment():
    return render_template('experiment_conductors.html')

@app.route('/experiment/physics/pendulum')
def exp_class7_pendulum():
    return render_template("experiment_pendulum.html")

@app.route('/experiment/physics/liquid_pressure')
def exp_class7_liquid_pressure():
    return render_template("experiment_liquid_pressure.html")

@app.route('/experiment/physics/magnet_poles')
def exp_class7_magnet_poles():
    return render_template("experiment_magnet_poles.html")

# -----------------------------
# General Chemistry
# -----------------------------
@app.route('/experiment/chemistry/solubility')
def solubility_experiment():
    return render_template('experiment_solubility.html')

@app.route('/experiment/chemistry/changes')
def changes_experiment():
    return render_template('experiment_changes.html')

@app.route('/experiment/chemistry/airburning')
def airburning_experiment():
    return render_template('experiment_airburning.html')


@app.route('/experiment/chemistry/crystallization')
def exp_class7_crystallization():
    return render_template('experiment_crystallization.html')

@app.route('/experiment/chemistry/acids_metals')
def exp_class7_acids_metals():
    return render_template('experiment_acids_metals.html')

@app.route('/experiment/chemistry/magnesium_burning')
def exp_class7_magnesium_burning():
    return render_template('experiment_magnesium_burning.html')

# -----------------------------
# General Biology
# -----------------------------
@app.route('/experiment/biology/plant_parts')
def plant_parts_experiment():
    return render_template('experiment_plant_parts.html')

@app.route('/experiment/biology/cells')
def cells_experiment():
    return render_template('experiment_cells.html')

@app.route('/experiment/biology/living_nonliving')
def living_nonliving_experiment():
    return render_template('experiment_living_nonliving.html')


@app.route('/experiment/biology/germination')
def exp_class7_germination():
    return render_template('experiment_germination.html')

@app.route('/experiment/biology/transport_water')
def exp_class7_transport_water():
    return render_template('experiment_transport_water.html')

@app.route('/experiment/biology/soil_profile')
def exp_class7_soil_profile():
    return render_template('experiment_soil_profile.html')

# -----------------------------
# General Math
# -----------------------------
@app.route('/experiment/math/triangle_property')
def triangle_property_experiment():
    return render_template('experiment_triangle_property.html')

@app.route('/experiment/math/straight_line_angles')
def straight_line_angles_experiment():
    return render_template('experiment_straight_line_angles.html')

@app.route('/experiment/math/parallel_line')
def parallel_line_experiment():
    return render_template('experiment_parallel_line.html')

@app.route('/experiment/math/exterior_angle')
def math_exterior_angle():
    return render_template('experiment_exterior_angle.html')

@app.route('/experiment/math/symmetry')
def math_symmetry():
    return render_template('experiment_symmetry.html')

@app.route('/experiment/math/perpendicular_bisector')
def math_perpendicular_bisector():
    return render_template('experiment_perpendicular_bisector.html')


# -----------------------------
# Class 8 Physics
# -----------------------------
@app.route('/experiment/class8/physics/friction')
def class8_physics_friction():
    return render_template('experiment_friction.html')

@app.route('/experiment/class8/physics/reflection')
def class8_physics_reflection():
    return render_template('experiment_reflection8.html')

@app.route('/experiment/class8/physics/pressure_air')
def class8_pressure_air():
    return render_template('experiment_class8_pressure_air.html')

@app.route('/experiment/class8/physics/electrostatic')
def class8_electrostatic():
    return render_template('experiment_class8_electrostatic.html')

@app.route('/experiment/class8/physics/pressure_liquid')
def class8_pressure_liquid():
    return render_template('experiment_class8_pressure_liquid.html')

@app.route('/experiment/class8/physics/simple_machine')
def class8_simple_machine():
    return render_template('experiment_class8_simple_machine.html')

# -----------------------------
# Class 8 Chemistry
# -----------------------------
@app.route('/experiment/class8/chemistry/rusting')
def class8_chem_rusting():
    return render_template('experiment_rusting.html')

@app.route('/experiment/class8/chemistry/heat_effect')
def class8_chem_heat_effect():
    return render_template('experiment_heat_effect.html')

@app.route('/experiment/class8/chemistry/separation')
def class8_chem_separation():
    return render_template('experiment_separation.html')

@app.route('/experiment/class8/chemistry/acid_base')
def class8_chem_acid_base():
    return render_template('experiment_class8_acid_base.html')

@app.route('/experiment/class8/chemistry/water_crystals')
def class8_chem_water_crystals():
    return render_template('experiment_class8_water_crystals.html')

@app.route('/experiment/class8/chemistry/heat_cuso4')
def class8_chem_heat_cuso4():
    return render_template('experiment_class8_heat_cuso4.html')

# -----------------------------
# Class 8 Biology
# -----------------------------
@app.route('/experiment/class8/biology/leaf_chlorophyll')
def class8_bio_leaf_chlorophyll():
    return render_template('experiment_leaf_chlorophyll.html')

@app.route('/experiment/class8/biology/microorganisms')
def class8_bio_microorganisms():
    return render_template('experiment_microorganisms.html')

@app.route('/experiment/class8/biology/respiration')
def class8_bio_respiration():
    return render_template('experiment_respiration.html')

@app.route('/experiment/class8/biology/transpiration')
def class8_bio_transpiration():
    return render_template('experiment_class8_transpiration.html')

@app.route('/experiment/class8/biology/vegetative')
def class8_bio_vegetative():
    return render_template('experiment_class8_vegetative.html')

@app.route('/experiment/class8/biology/blood_group')
def class8_bio_blood_group():
    return render_template('experiment_class8_blood_group.html')

# -----------------------------
# Class 8 Math
# -----------------------------
@app.route('/experiment/class8/math/polygon_angle_sum')
def class8_math_polygon_angle_sum():
    return render_template('experiment_polygon_angle_sum.html')

@app.route('/experiment/class8/math/pyt_thm')
def class8_math_pyt_thm():
    return render_template('experiment_pythagoras.html')

@app.route('/experiment/class8/math/construction')
def class8_math_construction():
    return render_template('experiment_construction.html')

@app.route('/experiment/class8/math/area_parallelogram')
def class8_math_area_parallelogram():
    return render_template('experiment_class8_math_area_parallelogram.html')

@app.route('/experiment/class8/math/construction_angles')
def class8_math_construction_angles():
    return render_template('experiment_class8_math_construction_angles.html')

@app.route('/experiment/class8/math/cube_volume')
def class8_math_cube_volume():
    return render_template('experiment_class8_math_cube_volume.html')

# -----------------------------
# Class 9 Physics
# -----------------------------
@app.route('/experiment/class9/physics/reflection')
def class9_physics_reflection():
    return render_template('experiment_class9_reflection.html')

@app.route('/experiment/class9/physics/refraction')
def class9_physics_refraction():
    return render_template('experiment_class9_refraction.html')

@app.route('/experiment/class9/physics/boyle')
def class9_physics_boyle():
    return render_template('experiment_class9_boyle.html')

@app.route('/experiment/class9/physics/sound')
def class9_physics_sound():
    return render_template('experiment_class9_sound.html')

@app.route('/experiment/class9/physics/density')
def class9_physics_density():
    return render_template('experiment_class9_density.html')

@app.route('/experiment/class9/physics/convex')
def class9_physics_convex():
    return render_template('experiment_class9_convex.html')



# -----------------------------
# Class 9 Chemistry
# -----------------------------
@app.route('/experiment/class9/chemistry/separation')
def class9_chemistry_separation():
    return render_template('experiment_class9_separation.html')

@app.route('/experiment/class9/chemistry/metals_acids')
def class9_chemistry_metals_acids():
    return render_template('experiment_class9_metals_acids.html')

@app.route('/experiment/class9/chemistry/conservation_mass')
def class9_chemistry_conservation_mass():
    return render_template('experiment_class9_conservation_mass.html')

@app.route('/experiment/class9/chemistry/neutralization')
def class9_chemistry_neutralization():
    return render_template('experiment_class9_neutralization.html')

@app.route('/experiment/class9/chemistry/solubility_gas')
def class9_chemistry_solubility_gas():
    return render_template('experiment_class9_solubility_gas.html')

@app.route('/experiment/class9/chemistry/precipitation')
def class9_chemistry_precipitation():
    return render_template('experiment_class9_precipitation.html')


# -----------------------------
# Class 9 Biology
# -----------------------------
@app.route('/experiment/class9/biology/cell_study')
def class9_biology_cell_study():
    return render_template('experiment_class9_cell_study.html')

@app.route('/experiment/class9/biology/osmosis')
def class9_biology_osmosis():
    return render_template('experiment_class9_osmosis.html')

@app.route('/experiment/class9/biology/respiration_seeds')
def class9_biology_respiration_seeds():
    return render_template('experiment_class9_respiration_seeds.html')

@app.route('/experiment/class9/biology/photosynthesis')
def class9_biology_photosynthesis():
    return render_template('experiment_class9_photosynthesis.html')

@app.route('/experiment/class9/biology/tissues')
def class9_biology_tissues():
    return render_template('experiment_class9_tissues.html')

@app.route('/experiment/class9/biology/microscope')
def class9_biology_microscope():
    return render_template('experiment_class9_microscope.html')


# -----------------------------
# Class 9 Math
# -----------------------------
@app.route('/experiment/class9/math/quadrilateral_angle_sum')
def class9_math_quadrilateral_angle_sum():
    return render_template('experiment_class9_quadrilateral_angle_sum.html')

@app.route('/experiment/class9/math/midpoint_theorem')
def class9_math_midpoint_theorem():
    return render_template('experiment_class9_midpoint_theorem.html')

@app.route('/experiment/class9/math/sa_volume')
def class9_math_sa_volume():
    return render_template('experiment_class9_sa_volume.html')

@app.route('/experiment/class9/math/heron')
def class9_math_heron():
    return render_template('experiment_class9_heron.html')

@app.route('/experiment/class9/math/construction')
def class9_math_construction():
    return render_template('experiment_class9_construction.html')

@app.route('/experiment/class9/math/statistics')
def class9_math_statistics():
    return render_template('experiment_class9_statistics.html')

# -----------------------------
# Class 10 Physics
# -----------------------------
@app.route('/experiment/class10/physics/newton_prism')
def exp_class10_newton_prism():
    return render_template("experiment_class10_newton_prism.html")

@app.route('/experiment/class10/physics/ohm_law')
def exp_class10_ohm_law():
    return render_template("experiment_class10_ohms_law.html")

@app.route('/experiment/class10/physics/conductivity')
def exp_class10_conductivity():
    return render_template("experiment_class10_conductivity.html")

@app.route('/experiment/class10/physics/magnets')
def exp_class10_magnets():
    return render_template("experiment_class10_magnet.html")

@app.route("/experiment/class10/physics/lens_focus")
def exp_class10_lens_focus():
    return render_template("experiment_class10_lens_focus.html")

@app.route("/experiment/class10/physics/electric_motor")
def exp_class10_electric_motor():
    return render_template("experiment_class10_electric_motor.html")

# -----------------------------
# Class 10 Chemistry
# -----------------------------
@app.route('/experiment/class10/chemistry/acids_bases_indicators')
def exp_class10_acids_bases_indicators():
    return render_template("experiment_class10_chem_acids_bases_indicators.html")

@app.route('/experiment/class10/chemistry/metal_nonmetal_reactions')
def exp_class10_metal_nonmetal():
    return render_template("experiment_class10_chem_metal_nonmetal_reactions.html")

@app.route('/experiment/class10/chemistry/decomposition')
def exp_class10_decomposition():
    return render_template("experiment_class10_chem_decomposition.html")

@app.route('/experiment/class10/chemistry/saponification')
def exp_class10_saponification():
    return render_template("experiment_class10_chem_saponification.html")

@app.route('/experiment/class10/chemistry/esterification')
def exp_class10_esterification():
    return render_template("experiment_class10_chem_esterification.html")

@app.route('/experiment/class10/chemistry/electrolysis')
def exp_class10_electrolysis():
    return render_template("experiment_class10_chem_electrolysis.html")



# -----------------------------
# Class 10 Biology
# -----------------------------
@app.route('/experiment/class10/biology/stomata')
def exp_class10_stomata():
    return render_template("experiment_class10_bio_stomata.html")

@app.route('/experiment/class10/biology/respiration')
def exp_class10_respiration():
    return render_template("experiment_class10_bio_respiration.html")

@app.route('/experiment/class10/biology/phototropism')
def exp_class10_phototropism():
    return render_template("experiment_class10_bio_phototropism.html")

@app.route('/experiment/class10/biology/binary_fission')
def exp_class10_binary_fission():
    return render_template("experiment_class10_bio_binary_fission.html")

@app.route('/experiment/class10/biology/transpiration')
def exp_class10_transpiration():
    return render_template("experiment_class10_bio_transpiration.html")

@app.route('/experiment/class10/biology/human_blood')
def exp_class10_human_blood():
    return render_template("experiment_class10_bio_human_blood.html")


# -----------------------------
# Class 10 Mathematics
# -----------------------------
@app.route('/experiment/class10/math/theorem_pythagoras')
def exp_class10_pythagoras():
    return render_template("experiment_class10_math_pythagoras.html")

@app.route('/experiment/class10/math/area_circle')
def exp_class10_area_circle():
    return render_template("experiment_class10_math_area_circle.html")

@app.route('/experiment/class10/math/similar_triangles')
def exp_class10_similar_triangles():
    return render_template("experiment_class10_math_similar_triangles.html")

@app.route('/experiment/class10/math/probability')
def exp_class10_probability():
    return render_template("experiment_class10_math_probability.html")

@app.route('/experiment/class10/math/trig_identity')
def exp_class10_trig_identity():
    return render_template("experiment_class10_math_trig_identity.html")

@app.route('/experiment/class10/math/mensuration')
def exp_class10_mensuration():
    return render_template("experiment_class10_math_mensuration.html")


# -----------------------------
# Run App
# -----------------------------
if __name__ == '__main__':
    app.run(debug=True)
