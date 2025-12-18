import Department from './Department.js';

export default class SubDepartment extends Department{
  _floor;
  constructor(id=0,name='Sub',isActive=true,floor=1){
    super(id,name,isActive); this._floor=floor;
  }

  get floor(){this._ensureAlive(); return this._floor;}
  set floor(v){this._ensureAlive(); if(typeof v!=='number') throw new TypeError('floor num'); this._floor=v;}

  show(){this._ensureAlive(); console.table({id:this._id,name:this._name,isActive:this._isActive,floor:this._floor});}

  static clone(inst){ return new SubDepartment(inst._id,inst._name,inst._isActive,inst._floor); }

  copy(){this._ensureAlive(); return this;}
}