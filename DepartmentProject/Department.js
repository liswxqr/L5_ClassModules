export default class department {
  _id; _name; _isActive; _deleted=false;
  #closeDepartment(){this._ensureAlive(); this._isActive=false;}

  constructor(id=0,name='Unnamed',isActive=true){
    this._id=id; this._name=name; this._isActive=Boolean(isActive);
  }

  _ensureAlive(){ if(this._deleted) throw new Error('Instance deleted'); }

  get id(){this._ensureAlive(); return this._id;}
  set id(v){this._ensureAlive(); if(typeof v!=='number') throw new TypeError('id num'); this._id=v;}

  get name(){this._ensureAlive(); return this._name;}
  set name(v){this._ensureAlive(); if(typeof v!=='string') throw new TypeError('name str'); this._name=v;}

  get isActive(){this._ensureAlive(); return this._isActive;}
  set isActive(v){this._ensureAlive(); this._isActive=!!v;}

  show(){this._ensureAlive(); console.table({id:this._id,name:this._name,isActive:this._isActive});}

  delete(){this._deleted=true; this._id=this._name=this._isActive=undefined; Object.freeze(this);}

  copy(){this._ensureAlive(); return this;}

  static clone(inst){ return new Department(inst._id,inst._name,inst._isActive); }

  close(){this.#closeDepartment();}
}