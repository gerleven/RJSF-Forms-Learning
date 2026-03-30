import Form from "@rjsf/core";
import type { RJSFSchema } from "@rjsf/utils/lib/types.js";
import validator from "@rjsf/validator-ajv8";
import "./MyForm.css";


const MyForm = () => {

    const schema: RJSFSchema = {
        type: "object",
        required: ["nombre"],
        properties: {
            nombre: { type: "string", title: "Nombre completo", minLength: 5 },
            edad: {
                type: "integer",
                minimum: 18, // Validación numérica
                maximum: 99
            },
            email: { type: "string", format: "email", title: "Correo electrónico" },
            stack: {
                type: "string",
                title: "Tecnología principal",
                enum: ["React", "Vue", "Angular"],
                default: "React"
            },
            añosExperiencia: { type: "integer", title: "Años de experiencia", minimum: 0, default: 5 },
            descripcionPersonal: { type: "string", title: "Descripción personal" }
        }
    };

    const uiSchema: any = {
        descripcionPersonal: {
            "ui:widget": "textarea",  // En lugar de un input de una sola línea, usa un textarea
            "ui:options": {
                rows: 5,
                classNames: "DescriptionTextArea"  // Puedes usar esta clase para aplicar estilos personalizados
            }
        },
        añosExperiencia: {
            "ui:widget": "range",    // En lugar de escribir el número, usa un slider
            "ui:help": "Selecciona tus años de experiencia",
            "ui:disabled": true
        },
        "ui:order": ["nombre", "edad", "email", "añosExperiencia", "descripcionPersonal", "stack"],  // Orden personalizado de los campos
        "ui:submitButtonOptions": {
            "submitText": "Registrar Desarrollador",
            "norender": false, // Cambia a true si quieres ocultarlo totalmente
            "props": {
                "className": "btn-primary-custom"
            }
        },
    };

    const myWidgets = {
        // Aquí podrías definir widgets personalizados si lo deseas
    };

    const customValidate = (formData: any, errors: any) => {
        // if (formData?.nombre?.toLowerCase().includes("test")) {
        //     errors.nombre.addError("El nombre no puede contener la palabra 'test'.");
        // }
        if (formData.nombre && formData.nombre.toLowerCase().includes("test")) {
            errors.nombre.addError("El nombre no puede contener la palabra 'test'.");
        }
        return errors;
    }

    const onSubmit = ({ formData }: any) => {
        console.log("Datos del formulario:", formData);
    }

    const onChange = ({ formData }: any) => {
        console.log("Datos cambiados:", formData);
    }

    const transformErrors = (errors: any[]) => {
        //Completar una validación personalizada para el campo de nombre
        return errors.map(error => {
            if (error.name === "required" && error.property === ".nombre") {
                return {
                    ...error,
                    message: "El campo 'Nombre completo' es obligatorio."
                };
            }
            return error;
        });
    };


    return (
        <div >
            <div>My form:</div>
            <Form
                schema={schema}
                validator={validator}
                uiSchema={uiSchema}
                customValidate={customValidate} // <-- Pasas tu función aquí
                onSubmit={onSubmit}
                onChange={onChange}
                widgets={myWidgets}
                transformErrors={transformErrors}
                liveValidate={true} // <-- Con esto, validará mientras escribes
                showErrorList={false} // <-- Oculta la lista de errores al final del formulario

            >
                <div className="submit-wrapper">
                    <button type="submit" className="my-custom-button">
                        Guardar Perfil
                    </button>
                </div>
            </Form>
            <div>Fin</div>
        </div>
    );
};

export default MyForm;