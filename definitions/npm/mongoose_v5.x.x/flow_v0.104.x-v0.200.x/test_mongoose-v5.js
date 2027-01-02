// @flow

import mongoose, { Schema } from "mongoose";

mongoose.connect('mongodb://host:port/dbname', error => {
  console.log(error)
})

mongoose.connect('mongodb://host:port/dbname').then(data => (data: Mongoose$Connection))

export const AdminSchema = new Schema(
  {
    _id: String,
    email: {
      type: String,
      set: (v: string) => v.toLowerCase().trim(),
      required: true
    },
    token: {
      type: String,
      required: true
    },
    name: String
  },
  {
    timestamps: true,
    collection: "admin"
  }
);

AdminSchema.index({ email: 1 }, { background: true });

AdminSchema.pre("save", function(next) {
  this._id = this.email;
  next();
});

export class AdminDoc /*:: extends Mongoose$Document */ {
  email: string;
  token: string;
  name: ?string;

  // internal properties
  _plainPassword: ?string;

  static test(ok: number): string {
    return ok.toString();
  }

  // NOT SUPPORTED in flow-typed tests
  // But will work with your code if you add in your .flowconfig
  //   [options]
  //   unsafe.enable_getters_and_setters=true
  //
  // get password(): ?string {
  //   return this._plainPassword;
  // }
  //
  // set password(password: string): void {
  //   this._plainPassword = password;
  //   this.token = this.encryptPassword(password);
  // }
  //
  // get fullname(): string {
  //   const fullname = [];
  //   if (this.lastname) fullname.push(this.lastname);
  //   if (this.name) fullname.push(this.name);
  //   if (this.middlename) fullname.push(this.middlename);
  //   return fullname.join(' ');
  // }

  encryptPassword(password: string): string {
    return "bcrypt.hashSync(password, 13)";
  }

  checkPassword(password: string): boolean {
    return !!"bcrypt.compareSync(password, this.token)";
  }
}

AdminSchema.loadClass(AdminDoc);

AdminSchema.query.byName = function(name: string) {
  return Admin.find({ name });
};
// $FlowExpectedError[incompatible-type]
AdminSchema.query = 123;

AdminSchema.post("save", (doc, next) => {
  doc.name = "Abc";
  // $FlowExpectedError
  doc.name = 123;
  next();
});

export const Admin = mongoose.model("Admin", AdminSchema);

Admin.findById(1).then(d => {
  if (d) {
    // $FlowExpectedError
    d.checkPassword(123);
  }
});

Admin.test(123);
// $FlowExpectedError
Admin.test("123");

const a = Admin.findOne({})
  .exec()
  .then(ddd => {
    if (ddd) {
      ddd.checkPassword("123");
      // $FlowExpectedError
      ddd.checkPassword(123);
    }
  });

const a1 = new Admin({ email: "123", token: "www" });
// $FlowExpectedError
const a2 = new Admin({ email: 123, token: "www" });


Admin.aggregate([ { $project : { email : 1 } } ]).allowDiskUse(true).exec()

//
export const UserSchema = new Schema(
  {
    email: {
      type: String,
      match: /^\w+@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/,
      set: (v: string) => v.toLowerCase().trim(),
      required: true
    },
    name: String
  },
  {
    timestamps: {
      createdAt: "created_at",
      updatedAt: "updated_at"
    },
    collection: "admin"
  }
);

const cappedSizeSchema: Mongoose$Schema<any> = new Schema({ name: String }, { capped: 1024 });
const cappedObjectSchema: Mongoose$Schema<any> = new Schema({ name: String }, { capped: { size: 1024 } });
const cappedFullSchema: Mongoose$Schema<any> = new Schema(
  { name: String },
  { capped: { size: 1024, max: 1000, autoIndexId: true } }
);
const notCappedSchema: Mongoose$Schema<any> = new Schema({ name: String }, { capped: false });
// $FlowExpectedError[incompatible-type]
const cappedTrue: SchemaOpts<any> = { capped: true };
// $FlowExpectedError[incompatible-type]
const cappedWithoutSize: SchemaOpts<any> = { capped: { max: 1000 } };

mongoose.disconnect(err => console.log("err"));

mongoose.disconnect().then(data => console.log(data));

const connectionModels: typeof mongoose.connection.models = mongoose.models;
const registeredModelNames: string[] = Object.keys(mongoose.models);
// $FlowExpectedError[incompatible-type]
const wrongModels: number = mongoose.models;

mongoose.models.User.findOne({ email: "a" });
mongoose.connection.models.User.findOne({ email: "a" });
const modelDoc: Mongoose$Document = new mongoose.models.User();
const connectionModelDoc: Mongoose$Document = new mongoose.connection.models.User();
const modelClasses: Array<typeof mongoose.Model> = [
  mongoose.models.User,
  mongoose.connection.models.User
];
// $FlowExpectedError[prop-missing]
mongoose.models.User.save();
// $FlowExpectedError[prop-missing]
mongoose.connection.models.User.save();

const calledObjectId: bson$ObjectId = mongoose.Types.ObjectId("507f1f77bcf86cd799439011");
const calledEmptyObjectId: bson$ObjectId = mongoose.Types.ObjectId();
const calledObjectIdHex: string = mongoose.Types.ObjectId(calledObjectId).toHexString();
const constructedObjectId: bson$ObjectId = new mongoose.Types.ObjectId("507f1f77bcf86cd799439011");
const parsedObjectId: bson$ObjectId = mongoose.Types.ObjectId.createFromHexString("507f1f77bcf86cd799439011");
// $FlowExpectedError[incompatible-type]
const calledObjectIdAsNumber: number = mongoose.Types.ObjectId("507f1f77bcf86cd799439011");

const calledSchema: Mongoose$Schema<any> = mongoose.Schema({ name: { type: String } });
const calledSchemaWithOptions: Mongoose$Schema<any> = Schema({ name: String }, { timestamps: true });
// $FlowExpectedError[incompatible-type]
const calledSchemaAsNumber: number = mongoose.Schema({ name: String });

const globalPlugin = (schema: Mongoose$Schema<any>, options?: { index: boolean, ... }) => {
  schema.add({ lastModified: Date });
};
mongoose.plugin(globalPlugin);
mongoose.plugin(globalPlugin, { index: true });
mongoose.plugin(schema => {
  schema.add({ lastModified: Date });
});
// $FlowExpectedError[incompatible-type]
const pluginResult: number = mongoose.plugin(globalPlugin);
