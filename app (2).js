/* مولّد من build.py — مصادر في مجلد المشروع */

window.SFX_MAN={"amb_hall": [0.4, 40.0], "amb_hall2": [40.8, 40.0], "footsteps_heels": [81.2, 5.248], "glass_clink": [86.848, 1.204], "plate_place": [88.453, 1.491], "plate_stack": [90.344, 1.873], "radio_noise": [92.617, 6.175], "horror_hit": [99.192, 4.143], "door_slam": [103.735, 1.689], "door_shut": [105.824, 0.459], "door_creak": [106.683, 2.679], "whispers": [109.762, 7.778], "heartbeat": [117.94, 40.0]};

window.VO_MAN={"bride_end": [0.4, 1.84], "bride_final": [2.64, 2.68], "bride_offer1": [5.72, 1.08], "bride_offer2": [7.2, 1.36], "bride_offer3": [8.96, 2.8], "bride_take": [12.16, 2.0], "end_bad_look": [14.56, 3.44], "end_bad_take": [18.4, 3.44], "end_good": [22.24, 5.6], "g1": [28.24, 1.6], "g2": [30.24, 1.4], "g3": [32.04, 1.36], "g4": [33.8, 1.8], "g5": [36.0, 1.96], "mgr_ch2": [38.36, 5.12], "mgr_ch2b": [43.88, 4.08], "mgr_ch3": [48.36, 3.52], "mgr_end": [52.28, 3.32], "mgr_final": [56.0, 11.64], "mgr_name_ok": [68.04, 9.48], "mgr_name_q": [77.92, 1.56], "mgr_serve": [79.88, 5.96], "mgr_task1": [86.24, 4.8], "mgr_task2": [91.44, 5.64], "mgr_warn": [97.48, 8.72], "mgr_welcome": [106.6, 5.8], "pa_1": [112.8, 7.32], "pa_2": [120.52, 3.28], "pa_3": [124.2, 3.6], "pa_end": [128.2, 5.32], "pa_name": [133.92, 5.366], "tape1": [139.686, 15.48], "tape2": [155.566, 9.92], "tape3": [165.886, 13.16], "tape4": [179.446, 9.84]};

( function () {

	class GLTFLoader extends THREE.Loader {

		constructor( manager ) {

			super( manager );
			this.dracoLoader = null;
			this.ktx2Loader = null;
			this.meshoptDecoder = null;
			this.pluginCallbacks = [];
			this.register( function ( parser ) {

				return new GLTFMaterialsClearcoatExtension( parser );

			} );
			this.register( function ( parser ) {

				return new GLTFTextureBasisUExtension( parser );

			} );
			this.register( function ( parser ) {

				return new GLTFTextureWebPExtension( parser );

			} );
			this.register( function ( parser ) {

				return new GLTFMaterialsSheenExtension( parser );

			} );
			this.register( function ( parser ) {

				return new GLTFMaterialsTransmissionExtension( parser );

			} );
			this.register( function ( parser ) {

				return new GLTFMaterialsVolumeExtension( parser );

			} );
			this.register( function ( parser ) {

				return new GLTFMaterialsIorExtension( parser );

			} );
			this.register( function ( parser ) {

				return new GLTFMaterialsSpecularExtension( parser );

			} );
			this.register( function ( parser ) {

				return new GLTFLightsExtension( parser );

			} );
			this.register( function ( parser ) {

				return new GLTFMeshoptCompression( parser );

			} );

		}

		load( url, onLoad, onProgress, onError ) {

			const scope = this;
			let resourcePath;

			if ( this.resourcePath !== '' ) {

				resourcePath = this.resourcePath;

			} else if ( this.path !== '' ) {

				resourcePath = this.path;

			} else {

				resourcePath = THREE.LoaderUtils.extractUrlBase( url );

			} // Tells the LoadingManager to track an extra item, which resolves after
			// the model is fully loaded. This means the count of items loaded will
			// be incorrect, but ensures manager.onLoad() does not fire early.


			this.manager.itemStart( url );

			const _onError = function ( e ) {

				if ( onError ) {

					onError( e );

				} else {

					console.error( e );

				}

				scope.manager.itemError( url );
				scope.manager.itemEnd( url );

			};

			const loader = new THREE.FileLoader( this.manager );
			loader.setPath( this.path );
			loader.setResponseType( 'arraybuffer' );
			loader.setRequestHeader( this.requestHeader );
			loader.setWithCredentials( this.withCredentials );
			loader.load( url, function ( data ) {

				try {

					scope.parse( data, resourcePath, function ( gltf ) {

						onLoad( gltf );
						scope.manager.itemEnd( url );

					}, _onError );

				} catch ( e ) {

					_onError( e );

				}

			}, onProgress, _onError );

		}

		setDRACOLoader( dracoLoader ) {

			this.dracoLoader = dracoLoader;
			return this;

		}

		setDDSLoader() {

			throw new Error( 'THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".' );

		}

		setKTX2Loader( ktx2Loader ) {

			this.ktx2Loader = ktx2Loader;
			return this;

		}

		setMeshoptDecoder( meshoptDecoder ) {

			this.meshoptDecoder = meshoptDecoder;
			return this;

		}

		register( callback ) {

			if ( this.pluginCallbacks.indexOf( callback ) === - 1 ) {

				this.pluginCallbacks.push( callback );

			}

			return this;

		}

		unregister( callback ) {

			if ( this.pluginCallbacks.indexOf( callback ) !== - 1 ) {

				this.pluginCallbacks.splice( this.pluginCallbacks.indexOf( callback ), 1 );

			}

			return this;

		}

		parse( data, path, onLoad, onError ) {

			let content;
			const extensions = {};
			const plugins = {};

			if ( typeof data === 'string' ) {

				content = data;

			} else {

				const magic = THREE.LoaderUtils.decodeText( new Uint8Array( data, 0, 4 ) );

				if ( magic === BINARY_EXTENSION_HEADER_MAGIC ) {

					try {

						extensions[ EXTENSIONS.KHR_BINARY_GLTF ] = new GLTFBinaryExtension( data );

					} catch ( error ) {

						if ( onError ) onError( error );
						return;

					}

					content = extensions[ EXTENSIONS.KHR_BINARY_GLTF ].content;

				} else {

					content = THREE.LoaderUtils.decodeText( new Uint8Array( data ) );

				}

			}

			const json = JSON.parse( content );

			if ( json.asset === undefined || json.asset.version[ 0 ] < 2 ) {

				if ( onError ) onError( new Error( 'THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.' ) );
				return;

			}

			const parser = new GLTFParser( json, {
				path: path || this.resourcePath || '',
				crossOrigin: this.crossOrigin,
				requestHeader: this.requestHeader,
				manager: this.manager,
				ktx2Loader: this.ktx2Loader,
				meshoptDecoder: this.meshoptDecoder
			} );
			parser.fileLoader.setRequestHeader( this.requestHeader );

			for ( let i = 0; i < this.pluginCallbacks.length; i ++ ) {

				const plugin = this.pluginCallbacks[ i ]( parser );
				plugins[ plugin.name ] = plugin; // Workaround to avoid determining as unknown extension
				// in addUnknownExtensionsToUserData().
				// Remove this workaround if we move all the existing
				// extension handlers to plugin system

				extensions[ plugin.name ] = true;

			}

			if ( json.extensionsUsed ) {

				for ( let i = 0; i < json.extensionsUsed.length; ++ i ) {

					const extensionName = json.extensionsUsed[ i ];
					const extensionsRequired = json.extensionsRequired || [];

					switch ( extensionName ) {

						case EXTENSIONS.KHR_MATERIALS_UNLIT:
							extensions[ extensionName ] = new GLTFMaterialsUnlitExtension();
							break;

						case EXTENSIONS.KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS:
							extensions[ extensionName ] = new GLTFMaterialsPbrSpecularGlossinessExtension();
							break;

						case EXTENSIONS.KHR_DRACO_MESH_COMPRESSION:
							extensions[ extensionName ] = new GLTFDracoMeshCompressionExtension( json, this.dracoLoader );
							break;

						case EXTENSIONS.KHR_TEXTURE_TRANSFORM:
							extensions[ extensionName ] = new GLTFTextureTransformExtension();
							break;

						case EXTENSIONS.KHR_MESH_QUANTIZATION:
							extensions[ extensionName ] = new GLTFMeshQuantizationExtension();
							break;

						default:
							if ( extensionsRequired.indexOf( extensionName ) >= 0 && plugins[ extensionName ] === undefined ) {

								console.warn( 'THREE.GLTFLoader: Unknown extension "' + extensionName + '".' );

							}

					}

				}

			}

			parser.setExtensions( extensions );
			parser.setPlugins( plugins );
			parser.parse( onLoad, onError );

		}

		parseAsync( data, path ) {

			const scope = this;
			return new Promise( function ( resolve, reject ) {

				scope.parse( data, path, resolve, reject );

			} );

		}

	}
	/* GLTFREGISTRY */


	function GLTFRegistry() {

		let objects = {};
		return {
			get: function ( key ) {

				return objects[ key ];

			},
			add: function ( key, object ) {

				objects[ key ] = object;

			},
			remove: function ( key ) {

				delete objects[ key ];

			},
			removeAll: function () {

				objects = {};

			}
		};

	}
	/*********************************/

	/********** EXTENSIONS ***********/

	/*********************************/


	const EXTENSIONS = {
		KHR_BINARY_GLTF: 'KHR_binary_glTF',
		KHR_DRACO_MESH_COMPRESSION: 'KHR_draco_mesh_compression',
		KHR_LIGHTS_PUNCTUAL: 'KHR_lights_punctual',
		KHR_MATERIALS_CLEARCOAT: 'KHR_materials_clearcoat',
		KHR_MATERIALS_IOR: 'KHR_materials_ior',
		KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS: 'KHR_materials_pbrSpecularGlossiness',
		KHR_MATERIALS_SHEEN: 'KHR_materials_sheen',
		KHR_MATERIALS_SPECULAR: 'KHR_materials_specular',
		KHR_MATERIALS_TRANSMISSION: 'KHR_materials_transmission',
		KHR_MATERIALS_UNLIT: 'KHR_materials_unlit',
		KHR_MATERIALS_VOLUME: 'KHR_materials_volume',
		KHR_TEXTURE_BASISU: 'KHR_texture_basisu',
		KHR_TEXTURE_TRANSFORM: 'KHR_texture_transform',
		KHR_MESH_QUANTIZATION: 'KHR_mesh_quantization',
		EXT_TEXTURE_WEBP: 'EXT_texture_webp',
		EXT_MESHOPT_COMPRESSION: 'EXT_meshopt_compression'
	};
	/**
 * Punctual Lights Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_lights_punctual
 */

	class GLTFLightsExtension {

		constructor( parser ) {

			this.parser = parser;
			this.name = EXTENSIONS.KHR_LIGHTS_PUNCTUAL; // THREE.Object3D instance caches

			this.cache = {
				refs: {},
				uses: {}
			};

		}

		_markDefs() {

			const parser = this.parser;
			const nodeDefs = this.parser.json.nodes || [];

			for ( let nodeIndex = 0, nodeLength = nodeDefs.length; nodeIndex < nodeLength; nodeIndex ++ ) {

				const nodeDef = nodeDefs[ nodeIndex ];

				if ( nodeDef.extensions && nodeDef.extensions[ this.name ] && nodeDef.extensions[ this.name ].light !== undefined ) {

					parser._addNodeRef( this.cache, nodeDef.extensions[ this.name ].light );

				}

			}

		}

		_loadLight( lightIndex ) {

			const parser = this.parser;
			const cacheKey = 'light:' + lightIndex;
			let dependency = parser.cache.get( cacheKey );
			if ( dependency ) return dependency;
			const json = parser.json;
			const extensions = json.extensions && json.extensions[ this.name ] || {};
			const lightDefs = extensions.lights || [];
			const lightDef = lightDefs[ lightIndex ];
			let lightNode;
			const color = new THREE.Color( 0xffffff );
			if ( lightDef.color !== undefined ) color.fromArray( lightDef.color );
			const range = lightDef.range !== undefined ? lightDef.range : 0;

			switch ( lightDef.type ) {

				case 'directional':
					lightNode = new THREE.DirectionalLight( color );
					lightNode.target.position.set( 0, 0, - 1 );
					lightNode.add( lightNode.target );
					break;

				case 'point':
					lightNode = new THREE.PointLight( color );
					lightNode.distance = range;
					break;

				case 'spot':
					lightNode = new THREE.SpotLight( color );
					lightNode.distance = range; // Handle spotlight properties.

					lightDef.spot = lightDef.spot || {};
					lightDef.spot.innerConeAngle = lightDef.spot.innerConeAngle !== undefined ? lightDef.spot.innerConeAngle : 0;
					lightDef.spot.outerConeAngle = lightDef.spot.outerConeAngle !== undefined ? lightDef.spot.outerConeAngle : Math.PI / 4.0;
					lightNode.angle = lightDef.spot.outerConeAngle;
					lightNode.penumbra = 1.0 - lightDef.spot.innerConeAngle / lightDef.spot.outerConeAngle;
					lightNode.target.position.set( 0, 0, - 1 );
					lightNode.add( lightNode.target );
					break;

				default:
					throw new Error( 'THREE.GLTFLoader: Unexpected light type: ' + lightDef.type );

			} // Some lights (e.g. spot) default to a position other than the origin. Reset the position
			// here, because node-level parsing will only override position if explicitly specified.


			lightNode.position.set( 0, 0, 0 );
			lightNode.decay = 2;
			if ( lightDef.intensity !== undefined ) lightNode.intensity = lightDef.intensity;
			lightNode.name = parser.createUniqueName( lightDef.name || 'light_' + lightIndex );
			dependency = Promise.resolve( lightNode );
			parser.cache.add( cacheKey, dependency );
			return dependency;

		}

		createNodeAttachment( nodeIndex ) {

			const self = this;
			const parser = this.parser;
			const json = parser.json;
			const nodeDef = json.nodes[ nodeIndex ];
			const lightDef = nodeDef.extensions && nodeDef.extensions[ this.name ] || {};
			const lightIndex = lightDef.light;
			if ( lightIndex === undefined ) return null;
			return this._loadLight( lightIndex ).then( function ( light ) {

				return parser._getNodeRef( self.cache, lightIndex, light );

			} );

		}

	}
	/**
 * Unlit Materials Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_materials_unlit
 */


	class GLTFMaterialsUnlitExtension {

		constructor() {

			this.name = EXTENSIONS.KHR_MATERIALS_UNLIT;

		}

		getMaterialType() {

			return THREE.MeshBasicMaterial;

		}

		extendParams( materialParams, materialDef, parser ) {

			const pending = [];
			materialParams.color = new THREE.Color( 1.0, 1.0, 1.0 );
			materialParams.opacity = 1.0;
			const metallicRoughness = materialDef.pbrMetallicRoughness;

			if ( metallicRoughness ) {

				if ( Array.isArray( metallicRoughness.baseColorFactor ) ) {

					const array = metallicRoughness.baseColorFactor;
					materialParams.color.fromArray( array );
					materialParams.opacity = array[ 3 ];

				}

				if ( metallicRoughness.baseColorTexture !== undefined ) {

					pending.push( parser.assignTexture( materialParams, 'map', metallicRoughness.baseColorTexture ) );

				}

			}

			return Promise.all( pending );

		}

	}
	/**
 * Clearcoat Materials Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_materials_clearcoat
 */


	class GLTFMaterialsClearcoatExtension {

		constructor( parser ) {

			this.parser = parser;
			this.name = EXTENSIONS.KHR_MATERIALS_CLEARCOAT;

		}

		getMaterialType( materialIndex ) {

			const parser = this.parser;
			const materialDef = parser.json.materials[ materialIndex ];
			if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) return null;
			return THREE.MeshPhysicalMaterial;

		}

		extendMaterialParams( materialIndex, materialParams ) {

			const parser = this.parser;
			const materialDef = parser.json.materials[ materialIndex ];

			if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) {

				return Promise.resolve();

			}

			const pending = [];
			const extension = materialDef.extensions[ this.name ];

			if ( extension.clearcoatFactor !== undefined ) {

				materialParams.clearcoat = extension.clearcoatFactor;

			}

			if ( extension.clearcoatTexture !== undefined ) {

				pending.push( parser.assignTexture( materialParams, 'clearcoatMap', extension.clearcoatTexture ) );

			}

			if ( extension.clearcoatRoughnessFactor !== undefined ) {

				materialParams.clearcoatRoughness = extension.clearcoatRoughnessFactor;

			}

			if ( extension.clearcoatRoughnessTexture !== undefined ) {

				pending.push( parser.assignTexture( materialParams, 'clearcoatRoughnessMap', extension.clearcoatRoughnessTexture ) );

			}

			if ( extension.clearcoatNormalTexture !== undefined ) {

				pending.push( parser.assignTexture( materialParams, 'clearcoatNormalMap', extension.clearcoatNormalTexture ) );

				if ( extension.clearcoatNormalTexture.scale !== undefined ) {

					const scale = extension.clearcoatNormalTexture.scale;
					materialParams.clearcoatNormalScale = new THREE.Vector2( scale, scale );

				}

			}

			return Promise.all( pending );

		}

	}
	/**
 * Sheen Materials Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Khronos/KHR_materials_sheen
 */


	class GLTFMaterialsSheenExtension {

		constructor( parser ) {

			this.parser = parser;
			this.name = EXTENSIONS.KHR_MATERIALS_SHEEN;

		}

		getMaterialType( materialIndex ) {

			const parser = this.parser;
			const materialDef = parser.json.materials[ materialIndex ];
			if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) return null;
			return THREE.MeshPhysicalMaterial;

		}

		extendMaterialParams( materialIndex, materialParams ) {

			const parser = this.parser;
			const materialDef = parser.json.materials[ materialIndex ];

			if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) {

				return Promise.resolve();

			}

			const pending = [];
			materialParams.sheenColor = new THREE.Color( 0, 0, 0 );
			materialParams.sheenRoughness = 0;
			materialParams.sheen = 1;
			const extension = materialDef.extensions[ this.name ];

			if ( extension.sheenColorFactor !== undefined ) {

				materialParams.sheenColor.fromArray( extension.sheenColorFactor );

			}

			if ( extension.sheenRoughnessFactor !== undefined ) {

				materialParams.sheenRoughness = extension.sheenRoughnessFactor;

			}

			if ( extension.sheenColorTexture !== undefined ) {

				pending.push( parser.assignTexture( materialParams, 'sheenColorMap', extension.sheenColorTexture ) );

			}

			if ( extension.sheenRoughnessTexture !== undefined ) {

				pending.push( parser.assignTexture( materialParams, 'sheenRoughnessMap', extension.sheenRoughnessTexture ) );

			}

			return Promise.all( pending );

		}

	}
	/**
 * Transmission Materials Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_materials_transmission
 * Draft: https://github.com/KhronosGroup/glTF/pull/1698
 */


	class GLTFMaterialsTransmissionExtension {

		constructor( parser ) {

			this.parser = parser;
			this.name = EXTENSIONS.KHR_MATERIALS_TRANSMISSION;

		}

		getMaterialType( materialIndex ) {

			const parser = this.parser;
			const materialDef = parser.json.materials[ materialIndex ];
			if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) return null;
			return THREE.MeshPhysicalMaterial;

		}

		extendMaterialParams( materialIndex, materialParams ) {

			const parser = this.parser;
			const materialDef = parser.json.materials[ materialIndex ];

			if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) {

				return Promise.resolve();

			}

			const pending = [];
			const extension = materialDef.extensions[ this.name ];

			if ( extension.transmissionFactor !== undefined ) {

				materialParams.transmission = extension.transmissionFactor;

			}

			if ( extension.transmissionTexture !== undefined ) {

				pending.push( parser.assignTexture( materialParams, 'transmissionMap', extension.transmissionTexture ) );

			}

			return Promise.all( pending );

		}

	}
	/**
 * Materials Volume Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_materials_volume
 */


	class GLTFMaterialsVolumeExtension {

		constructor( parser ) {

			this.parser = parser;
			this.name = EXTENSIONS.KHR_MATERIALS_VOLUME;

		}

		getMaterialType( materialIndex ) {

			const parser = this.parser;
			const materialDef = parser.json.materials[ materialIndex ];
			if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) return null;
			return THREE.MeshPhysicalMaterial;

		}

		extendMaterialParams( materialIndex, materialParams ) {

			const parser = this.parser;
			const materialDef = parser.json.materials[ materialIndex ];

			if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) {

				return Promise.resolve();

			}

			const pending = [];
			const extension = materialDef.extensions[ this.name ];
			materialParams.thickness = extension.thicknessFactor !== undefined ? extension.thicknessFactor : 0;

			if ( extension.thicknessTexture !== undefined ) {

				pending.push( parser.assignTexture( materialParams, 'thicknessMap', extension.thicknessTexture ) );

			}

			materialParams.attenuationDistance = extension.attenuationDistance || 0;
			const colorArray = extension.attenuationColor || [ 1, 1, 1 ];
			materialParams.attenuationColor = new THREE.Color( colorArray[ 0 ], colorArray[ 1 ], colorArray[ 2 ] );
			return Promise.all( pending );

		}

	}
	/**
 * Materials ior Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_materials_ior
 */


	class GLTFMaterialsIorExtension {

		constructor( parser ) {

			this.parser = parser;
			this.name = EXTENSIONS.KHR_MATERIALS_IOR;

		}

		getMaterialType( materialIndex ) {

			const parser = this.parser;
			const materialDef = parser.json.materials[ materialIndex ];
			if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) return null;
			return THREE.MeshPhysicalMaterial;

		}

		extendMaterialParams( materialIndex, materialParams ) {

			const parser = this.parser;
			const materialDef = parser.json.materials[ materialIndex ];

			if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) {

				return Promise.resolve();

			}

			const extension = materialDef.extensions[ this.name ];
			materialParams.ior = extension.ior !== undefined ? extension.ior : 1.5;
			return Promise.resolve();

		}

	}
	/**
 * Materials specular Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_materials_specular
 */


	class GLTFMaterialsSpecularExtension {

		constructor( parser ) {

			this.parser = parser;
			this.name = EXTENSIONS.KHR_MATERIALS_SPECULAR;

		}

		getMaterialType( materialIndex ) {

			const parser = this.parser;
			const materialDef = parser.json.materials[ materialIndex ];
			if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) return null;
			return THREE.MeshPhysicalMaterial;

		}

		extendMaterialParams( materialIndex, materialParams ) {

			const parser = this.parser;
			const materialDef = parser.json.materials[ materialIndex ];

			if ( ! materialDef.extensions || ! materialDef.extensions[ this.name ] ) {

				return Promise.resolve();

			}

			const pending = [];
			const extension = materialDef.extensions[ this.name ];
			materialParams.specularIntensity = extension.specularFactor !== undefined ? extension.specularFactor : 1.0;

			if ( extension.specularTexture !== undefined ) {

				pending.push( parser.assignTexture( materialParams, 'specularIntensityMap', extension.specularTexture ) );

			}

			const colorArray = extension.specularColorFactor || [ 1, 1, 1 ];
			materialParams.specularColor = new THREE.Color( colorArray[ 0 ], colorArray[ 1 ], colorArray[ 2 ] );

			if ( extension.specularColorTexture !== undefined ) {

				pending.push( parser.assignTexture( materialParams, 'specularColorMap', extension.specularColorTexture ).then( function ( texture ) {

					texture.encoding = THREE.sRGBEncoding;

				} ) );

			}

			return Promise.all( pending );

		}

	}
	/**
 * BasisU THREE.Texture Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_texture_basisu
 */


	class GLTFTextureBasisUExtension {

		constructor( parser ) {

			this.parser = parser;
			this.name = EXTENSIONS.KHR_TEXTURE_BASISU;

		}

		loadTexture( textureIndex ) {

			const parser = this.parser;
			const json = parser.json;
			const textureDef = json.textures[ textureIndex ];

			if ( ! textureDef.extensions || ! textureDef.extensions[ this.name ] ) {

				return null;

			}

			const extension = textureDef.extensions[ this.name ];
			const source = json.images[ extension.source ];
			const loader = parser.options.ktx2Loader;

			if ( ! loader ) {

				if ( json.extensionsRequired && json.extensionsRequired.indexOf( this.name ) >= 0 ) {

					throw new Error( 'THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures' );

				} else {

					// Assumes that the extension is optional and that a fallback texture is present
					return null;

				}

			}

			return parser.loadTextureImage( textureIndex, source, loader );

		}

	}
	/**
 * WebP THREE.Texture Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Vendor/EXT_texture_webp
 */


	class GLTFTextureWebPExtension {

		constructor( parser ) {

			this.parser = parser;
			this.name = EXTENSIONS.EXT_TEXTURE_WEBP;
			this.isSupported = null;

		}

		loadTexture( textureIndex ) {

			const name = this.name;
			const parser = this.parser;
			const json = parser.json;
			const textureDef = json.textures[ textureIndex ];

			if ( ! textureDef.extensions || ! textureDef.extensions[ name ] ) {

				return null;

			}

			const extension = textureDef.extensions[ name ];
			const source = json.images[ extension.source ];
			let loader = parser.textureLoader;

			if ( source.uri ) {

				const handler = parser.options.manager.getHandler( source.uri );
				if ( handler !== null ) loader = handler;

			}

			return this.detectSupport().then( function ( isSupported ) {

				if ( isSupported ) return parser.loadTextureImage( textureIndex, source, loader );

				if ( json.extensionsRequired && json.extensionsRequired.indexOf( name ) >= 0 ) {

					throw new Error( 'THREE.GLTFLoader: WebP required by asset but unsupported.' );

				} // Fall back to PNG or JPEG.


				return parser.loadTexture( textureIndex );

			} );

		}

		detectSupport() {

			if ( ! this.isSupported ) {

				this.isSupported = new Promise( function ( resolve ) {

					const image = new Image(); // Lossy test image. Support for lossy images doesn't guarantee support for all
					// WebP images, unfortunately.

					image.src = 'data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA';

					image.onload = image.onerror = function () {

						resolve( image.height === 1 );

					};

				} );

			}

			return this.isSupported;

		}

	}
	/**
 * meshopt BufferView Compression Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Vendor/EXT_meshopt_compression
 */


	class GLTFMeshoptCompression {

		constructor( parser ) {

			this.name = EXTENSIONS.EXT_MESHOPT_COMPRESSION;
			this.parser = parser;

		}

		loadBufferView( index ) {

			const json = this.parser.json;
			const bufferView = json.bufferViews[ index ];

			if ( bufferView.extensions && bufferView.extensions[ this.name ] ) {

				const extensionDef = bufferView.extensions[ this.name ];
				const buffer = this.parser.getDependency( 'buffer', extensionDef.buffer );
				const decoder = this.parser.options.meshoptDecoder;

				if ( ! decoder || ! decoder.supported ) {

					if ( json.extensionsRequired && json.extensionsRequired.indexOf( this.name ) >= 0 ) {

						throw new Error( 'THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files' );

					} else {

						// Assumes that the extension is optional and that fallback buffer data is present
						return null;

					}

				}

				return Promise.all( [ buffer, decoder.ready ] ).then( function ( res ) {

					const byteOffset = extensionDef.byteOffset || 0;
					const byteLength = extensionDef.byteLength || 0;
					const count = extensionDef.count;
					const stride = extensionDef.byteStride;
					const result = new ArrayBuffer( count * stride );
					const source = new Uint8Array( res[ 0 ], byteOffset, byteLength );
					decoder.decodeGltfBuffer( new Uint8Array( result ), count, stride, source, extensionDef.mode, extensionDef.filter );
					return result;

				} );

			} else {

				return null;

			}

		}

	}
	/* BINARY EXTENSION */


	const BINARY_EXTENSION_HEADER_MAGIC = 'glTF';
	const BINARY_EXTENSION_HEADER_LENGTH = 12;
	const BINARY_EXTENSION_CHUNK_TYPES = {
		JSON: 0x4E4F534A,
		BIN: 0x004E4942
	};

	class GLTFBinaryExtension {

		constructor( data ) {

			this.name = EXTENSIONS.KHR_BINARY_GLTF;
			this.content = null;
			this.body = null;
			const headerView = new DataView( data, 0, BINARY_EXTENSION_HEADER_LENGTH );
			this.header = {
				magic: THREE.LoaderUtils.decodeText( new Uint8Array( data.slice( 0, 4 ) ) ),
				version: headerView.getUint32( 4, true ),
				length: headerView.getUint32( 8, true )
			};

			if ( this.header.magic !== BINARY_EXTENSION_HEADER_MAGIC ) {

				throw new Error( 'THREE.GLTFLoader: Unsupported glTF-Binary header.' );

			} else if ( this.header.version < 2.0 ) {

				throw new Error( 'THREE.GLTFLoader: Legacy binary file detected.' );

			}

			const chunkContentsLength = this.header.length - BINARY_EXTENSION_HEADER_LENGTH;
			const chunkView = new DataView( data, BINARY_EXTENSION_HEADER_LENGTH );
			let chunkIndex = 0;

			while ( chunkIndex < chunkContentsLength ) {

				const chunkLength = chunkView.getUint32( chunkIndex, true );
				chunkIndex += 4;
				const chunkType = chunkView.getUint32( chunkIndex, true );
				chunkIndex += 4;

				if ( chunkType === BINARY_EXTENSION_CHUNK_TYPES.JSON ) {

					const contentArray = new Uint8Array( data, BINARY_EXTENSION_HEADER_LENGTH + chunkIndex, chunkLength );
					this.content = THREE.LoaderUtils.decodeText( contentArray );

				} else if ( chunkType === BINARY_EXTENSION_CHUNK_TYPES.BIN ) {

					const byteOffset = BINARY_EXTENSION_HEADER_LENGTH + chunkIndex;
					this.body = data.slice( byteOffset, byteOffset + chunkLength );

				} // Clients must ignore chunks with unknown types.


				chunkIndex += chunkLength;

			}

			if ( this.content === null ) {

				throw new Error( 'THREE.GLTFLoader: JSON content not found.' );

			}

		}

	}
	/**
 * DRACO THREE.Mesh Compression Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_draco_mesh_compression
 */


	class GLTFDracoMeshCompressionExtension {

		constructor( json, dracoLoader ) {

			if ( ! dracoLoader ) {

				throw new Error( 'THREE.GLTFLoader: No DRACOLoader instance provided.' );

			}

			this.name = EXTENSIONS.KHR_DRACO_MESH_COMPRESSION;
			this.json = json;
			this.dracoLoader = dracoLoader;
			this.dracoLoader.preload();

		}

		decodePrimitive( primitive, parser ) {

			const json = this.json;
			const dracoLoader = this.dracoLoader;
			const bufferViewIndex = primitive.extensions[ this.name ].bufferView;
			const gltfAttributeMap = primitive.extensions[ this.name ].attributes;
			const threeAttributeMap = {};
			const attributeNormalizedMap = {};
			const attributeTypeMap = {};

			for ( const attributeName in gltfAttributeMap ) {

				const threeAttributeName = ATTRIBUTES[ attributeName ] || attributeName.toLowerCase();
				threeAttributeMap[ threeAttributeName ] = gltfAttributeMap[ attributeName ];

			}

			for ( const attributeName in primitive.attributes ) {

				const threeAttributeName = ATTRIBUTES[ attributeName ] || attributeName.toLowerCase();

				if ( gltfAttributeMap[ attributeName ] !== undefined ) {

					const accessorDef = json.accessors[ primitive.attributes[ attributeName ] ];
					const componentType = WEBGL_COMPONENT_TYPES[ accessorDef.componentType ];
					attributeTypeMap[ threeAttributeName ] = componentType;
					attributeNormalizedMap[ threeAttributeName ] = accessorDef.normalized === true;

				}

			}

			return parser.getDependency( 'bufferView', bufferViewIndex ).then( function ( bufferView ) {

				return new Promise( function ( resolve ) {

					dracoLoader.decodeDracoFile( bufferView, function ( geometry ) {

						for ( const attributeName in geometry.attributes ) {

							const attribute = geometry.attributes[ attributeName ];
							const normalized = attributeNormalizedMap[ attributeName ];
							if ( normalized !== undefined ) attribute.normalized = normalized;

						}

						resolve( geometry );

					}, threeAttributeMap, attributeTypeMap );

				} );

			} );

		}

	}
	/**
 * THREE.Texture Transform Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_texture_transform
 */


	class GLTFTextureTransformExtension {

		constructor() {

			this.name = EXTENSIONS.KHR_TEXTURE_TRANSFORM;

		}

		extendTexture( texture, transform ) {

			if ( transform.texCoord !== undefined ) {

				console.warn( 'THREE.GLTFLoader: Custom UV sets in "' + this.name + '" extension not yet supported.' );

			}

			if ( transform.offset === undefined && transform.rotation === undefined && transform.scale === undefined ) {

				// See https://github.com/mrdoob/three.js/issues/21819.
				return texture;

			}

			texture = texture.clone();

			if ( transform.offset !== undefined ) {

				texture.offset.fromArray( transform.offset );

			}

			if ( transform.rotation !== undefined ) {

				texture.rotation = transform.rotation;

			}

			if ( transform.scale !== undefined ) {

				texture.repeat.fromArray( transform.scale );

			}

			texture.needsUpdate = true;
			return texture;

		}

	}
	/**
 * Specular-Glossiness Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Archived/KHR_materials_pbrSpecularGlossiness
 */

	/**
 * A sub class of StandardMaterial with some of the functionality
 * changed via the `onBeforeCompile` callback
 * @pailhead
 */


	class GLTFMeshStandardSGMaterial extends THREE.MeshStandardMaterial {

		constructor( params ) {

			super();
			this.isGLTFSpecularGlossinessMaterial = true; //various chunks that need replacing

			const specularMapParsFragmentChunk = [ '#ifdef USE_SPECULARMAP', '	uniform sampler2D specularMap;', '#endif' ].join( '\n' );
			const glossinessMapParsFragmentChunk = [ '#ifdef USE_GLOSSINESSMAP', '	uniform sampler2D glossinessMap;', '#endif' ].join( '\n' );
			const specularMapFragmentChunk = [ 'vec3 specularFactor = specular;', '#ifdef USE_SPECULARMAP', '	vec4 texelSpecular = texture2D( specularMap, vUv );', '	// reads channel RGB, compatible with a glTF Specular-Glossiness (RGBA) texture', '	specularFactor *= texelSpecular.rgb;', '#endif' ].join( '\n' );
			const glossinessMapFragmentChunk = [ 'float glossinessFactor = glossiness;', '#ifdef USE_GLOSSINESSMAP', '	vec4 texelGlossiness = texture2D( glossinessMap, vUv );', '	// reads channel A, compatible with a glTF Specular-Glossiness (RGBA) texture', '	glossinessFactor *= texelGlossiness.a;', '#endif' ].join( '\n' );
			const lightPhysicalFragmentChunk = [ 'PhysicalMaterial material;', 'material.diffuseColor = diffuseColor.rgb * ( 1. - max( specularFactor.r, max( specularFactor.g, specularFactor.b ) ) );', 'vec3 dxy = max( abs( dFdx( geometryNormal ) ), abs( dFdy( geometryNormal ) ) );', 'float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );', 'material.roughness = max( 1.0 - glossinessFactor, 0.0525 ); // 0.0525 corresponds to the base mip of a 256 cubemap.', 'material.roughness += geometryRoughness;', 'material.roughness = min( material.roughness, 1.0 );', 'material.specularColor = specularFactor;' ].join( '\n' );
			const uniforms = {
				specular: {
					value: new THREE.Color().setHex( 0xffffff )
				},
				glossiness: {
					value: 1
				},
				specularMap: {
					value: null
				},
				glossinessMap: {
					value: null
				}
			};
			this._extraUniforms = uniforms;

			this.onBeforeCompile = function ( shader ) {

				for ( const uniformName in uniforms ) {

					shader.uniforms[ uniformName ] = uniforms[ uniformName ];

				}

				shader.fragmentShader = shader.fragmentShader.replace( 'uniform float roughness;', 'uniform vec3 specular;' ).replace( 'uniform float metalness;', 'uniform float glossiness;' ).replace( '#include <roughnessmap_pars_fragment>', specularMapParsFragmentChunk ).replace( '#include <metalnessmap_pars_fragment>', glossinessMapParsFragmentChunk ).replace( '#include <roughnessmap_fragment>', specularMapFragmentChunk ).replace( '#include <metalnessmap_fragment>', glossinessMapFragmentChunk ).replace( '#include <lights_physical_fragment>', lightPhysicalFragmentChunk );

			};

			Object.defineProperties( this, {
				specular: {
					get: function () {

						return uniforms.specular.value;

					},
					set: function ( v ) {

						uniforms.specular.value = v;

					}
				},
				specularMap: {
					get: function () {

						return uniforms.specularMap.value;

					},
					set: function ( v ) {

						uniforms.specularMap.value = v;

						if ( v ) {

							this.defines.USE_SPECULARMAP = ''; // USE_UV is set by the renderer for specular maps

						} else {

							delete this.defines.USE_SPECULARMAP;

						}

					}
				},
				glossiness: {
					get: function () {

						return uniforms.glossiness.value;

					},
					set: function ( v ) {

						uniforms.glossiness.value = v;

					}
				},
				glossinessMap: {
					get: function () {

						return uniforms.glossinessMap.value;

					},
					set: function ( v ) {

						uniforms.glossinessMap.value = v;

						if ( v ) {

							this.defines.USE_GLOSSINESSMAP = '';
							this.defines.USE_UV = '';

						} else {

							delete this.defines.USE_GLOSSINESSMAP;
							delete this.defines.USE_UV;

						}

					}
				}
			} );
			delete this.metalness;
			delete this.roughness;
			delete this.metalnessMap;
			delete this.roughnessMap;
			this.setValues( params );

		}

		copy( source ) {

			super.copy( source );
			this.specularMap = source.specularMap;
			this.specular.copy( source.specular );
			this.glossinessMap = source.glossinessMap;
			this.glossiness = source.glossiness;
			delete this.metalness;
			delete this.roughness;
			delete this.metalnessMap;
			delete this.roughnessMap;
			return this;

		}

	}

	class GLTFMaterialsPbrSpecularGlossinessExtension {

		constructor() {

			this.name = EXTENSIONS.KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS;
			this.specularGlossinessParams = [ 'color', 'map', 'lightMap', 'lightMapIntensity', 'aoMap', 'aoMapIntensity', 'emissive', 'emissiveIntensity', 'emissiveMap', 'bumpMap', 'bumpScale', 'normalMap', 'normalMapType', 'displacementMap', 'displacementScale', 'displacementBias', 'specularMap', 'specular', 'glossinessMap', 'glossiness', 'alphaMap', 'envMap', 'envMapIntensity', 'refractionRatio' ];

		}

		getMaterialType() {

			return GLTFMeshStandardSGMaterial;

		}

		extendParams( materialParams, materialDef, parser ) {

			const pbrSpecularGlossiness = materialDef.extensions[ this.name ];
			materialParams.color = new THREE.Color( 1.0, 1.0, 1.0 );
			materialParams.opacity = 1.0;
			const pending = [];

			if ( Array.isArray( pbrSpecularGlossiness.diffuseFactor ) ) {

				const array = pbrSpecularGlossiness.diffuseFactor;
				materialParams.color.fromArray( array );
				materialParams.opacity = array[ 3 ];

			}

			if ( pbrSpecularGlossiness.diffuseTexture !== undefined ) {

				pending.push( parser.assignTexture( materialParams, 'map', pbrSpecularGlossiness.diffuseTexture ) );

			}

			materialParams.emissive = new THREE.Color( 0.0, 0.0, 0.0 );
			materialParams.glossiness = pbrSpecularGlossiness.glossinessFactor !== undefined ? pbrSpecularGlossiness.glossinessFactor : 1.0;
			materialParams.specular = new THREE.Color( 1.0, 1.0, 1.0 );

			if ( Array.isArray( pbrSpecularGlossiness.specularFactor ) ) {

				materialParams.specular.fromArray( pbrSpecularGlossiness.specularFactor );

			}

			if ( pbrSpecularGlossiness.specularGlossinessTexture !== undefined ) {

				const specGlossMapDef = pbrSpecularGlossiness.specularGlossinessTexture;
				pending.push( parser.assignTexture( materialParams, 'glossinessMap', specGlossMapDef ) );
				pending.push( parser.assignTexture( materialParams, 'specularMap', specGlossMapDef ) );

			}

			return Promise.all( pending );

		}

		createMaterial( materialParams ) {

			const material = new GLTFMeshStandardSGMaterial( materialParams );
			material.fog = true;
			material.color = materialParams.color;
			material.map = materialParams.map === undefined ? null : materialParams.map;
			material.lightMap = null;
			material.lightMapIntensity = 1.0;
			material.aoMap = materialParams.aoMap === undefined ? null : materialParams.aoMap;
			material.aoMapIntensity = 1.0;
			material.emissive = materialParams.emissive;
			material.emissiveIntensity = 1.0;
			material.emissiveMap = materialParams.emissiveMap === undefined ? null : materialParams.emissiveMap;
			material.bumpMap = materialParams.bumpMap === undefined ? null : materialParams.bumpMap;
			material.bumpScale = 1;
			material.normalMap = materialParams.normalMap === undefined ? null : materialParams.normalMap;
			material.normalMapType = THREE.TangentSpaceNormalMap;
			if ( materialParams.normalScale ) material.normalScale = materialParams.normalScale;
			material.displacementMap = null;
			material.displacementScale = 1;
			material.displacementBias = 0;
			material.specularMap = materialParams.specularMap === undefined ? null : materialParams.specularMap;
			material.specular = materialParams.specular;
			material.glossinessMap = materialParams.glossinessMap === undefined ? null : materialParams.glossinessMap;
			material.glossiness = materialParams.glossiness;
			material.alphaMap = null;
			material.envMap = materialParams.envMap === undefined ? null : materialParams.envMap;
			material.envMapIntensity = 1.0;
			material.refractionRatio = 0.98;
			return material;

		}

	}
	/**
 * THREE.Mesh Quantization Extension
 *
 * Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_mesh_quantization
 */


	class GLTFMeshQuantizationExtension {

		constructor() {

			this.name = EXTENSIONS.KHR_MESH_QUANTIZATION;

		}

	}
	/*********************************/

	/********** INTERPOLATION ********/

	/*********************************/
	// Spline Interpolation
	// Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#appendix-c-spline-interpolation


	class GLTFCubicSplineInterpolant extends THREE.Interpolant {

		constructor( parameterPositions, sampleValues, sampleSize, resultBuffer ) {

			super( parameterPositions, sampleValues, sampleSize, resultBuffer );

		}

		copySampleValue_( index ) {

			// Copies a sample value to the result buffer. See description of glTF
			// CUBICSPLINE values layout in interpolate_() function below.
			const result = this.resultBuffer,
				values = this.sampleValues,
				valueSize = this.valueSize,
				offset = index * valueSize * 3 + valueSize;

			for ( let i = 0; i !== valueSize; i ++ ) {

				result[ i ] = values[ offset + i ];

			}

			return result;

		}

	}

	GLTFCubicSplineInterpolant.prototype.beforeStart_ = GLTFCubicSplineInterpolant.prototype.copySampleValue_;
	GLTFCubicSplineInterpolant.prototype.afterEnd_ = GLTFCubicSplineInterpolant.prototype.copySampleValue_;

	GLTFCubicSplineInterpolant.prototype.interpolate_ = function ( i1, t0, t, t1 ) {

		const result = this.resultBuffer;
		const values = this.sampleValues;
		const stride = this.valueSize;
		const stride2 = stride * 2;
		const stride3 = stride * 3;
		const td = t1 - t0;
		const p = ( t - t0 ) / td;
		const pp = p * p;
		const ppp = pp * p;
		const offset1 = i1 * stride3;
		const offset0 = offset1 - stride3;
		const s2 = - 2 * ppp + 3 * pp;
		const s3 = ppp - pp;
		const s0 = 1 - s2;
		const s1 = s3 - pp + p; // Layout of keyframe output values for CUBICSPLINE animations:
		//   [ inTangent_1, splineVertex_1, outTangent_1, inTangent_2, splineVertex_2, ... ]

		for ( let i = 0; i !== stride; i ++ ) {

			const p0 = values[ offset0 + i + stride ]; // splineVertex_k

			const m0 = values[ offset0 + i + stride2 ] * td; // outTangent_k * (t_k+1 - t_k)

			const p1 = values[ offset1 + i + stride ]; // splineVertex_k+1

			const m1 = values[ offset1 + i ] * td; // inTangent_k+1 * (t_k+1 - t_k)

			result[ i ] = s0 * p0 + s1 * m0 + s2 * p1 + s3 * m1;

		}

		return result;

	};

	const _q = new THREE.Quaternion();

	class GLTFCubicSplineQuaternionInterpolant extends GLTFCubicSplineInterpolant {

		interpolate_( i1, t0, t, t1 ) {

			const result = super.interpolate_( i1, t0, t, t1 );

			_q.fromArray( result ).normalize().toArray( result );

			return result;

		}

	}
	/*********************************/

	/********** INTERNALS ************/

	/*********************************/

	/* CONSTANTS */


	const WEBGL_CONSTANTS = {
		FLOAT: 5126,
		//FLOAT_MAT2: 35674,
		FLOAT_MAT3: 35675,
		FLOAT_MAT4: 35676,
		FLOAT_VEC2: 35664,
		FLOAT_VEC3: 35665,
		FLOAT_VEC4: 35666,
		LINEAR: 9729,
		REPEAT: 10497,
		SAMPLER_2D: 35678,
		POINTS: 0,
		LINES: 1,
		LINE_LOOP: 2,
		LINE_STRIP: 3,
		TRIANGLES: 4,
		TRIANGLE_STRIP: 5,
		TRIANGLE_FAN: 6,
		UNSIGNED_BYTE: 5121,
		UNSIGNED_SHORT: 5123
	};
	const WEBGL_COMPONENT_TYPES = {
		5120: Int8Array,
		5121: Uint8Array,
		5122: Int16Array,
		5123: Uint16Array,
		5125: Uint32Array,
		5126: Float32Array
	};
	const WEBGL_FILTERS = {
		9728: THREE.NearestFilter,
		9729: THREE.LinearFilter,
		9984: THREE.NearestMipmapNearestFilter,
		9985: THREE.LinearMipmapNearestFilter,
		9986: THREE.NearestMipmapLinearFilter,
		9987: THREE.LinearMipmapLinearFilter
	};
	const WEBGL_WRAPPINGS = {
		33071: THREE.ClampToEdgeWrapping,
		33648: THREE.MirroredRepeatWrapping,
		10497: THREE.RepeatWrapping
	};
	const WEBGL_TYPE_SIZES = {
		'SCALAR': 1,
		'VEC2': 2,
		'VEC3': 3,
		'VEC4': 4,
		'MAT2': 4,
		'MAT3': 9,
		'MAT4': 16
	};
	const ATTRIBUTES = {
		POSITION: 'position',
		NORMAL: 'normal',
		TANGENT: 'tangent',
		TEXCOORD_0: 'uv',
		TEXCOORD_1: 'uv2',
		COLOR_0: 'color',
		WEIGHTS_0: 'skinWeight',
		JOINTS_0: 'skinIndex'
	};
	const PATH_PROPERTIES = {
		scale: 'scale',
		translation: 'position',
		rotation: 'quaternion',
		weights: 'morphTargetInfluences'
	};
	const INTERPOLATION = {
		CUBICSPLINE: undefined,
		// We use a custom interpolant (GLTFCubicSplineInterpolation) for CUBICSPLINE tracks. Each
		// keyframe track will be initialized with a default interpolation type, then modified.
		LINEAR: THREE.InterpolateLinear,
		STEP: THREE.InterpolateDiscrete
	};
	const ALPHA_MODES = {
		OPAQUE: 'OPAQUE',
		MASK: 'MASK',
		BLEND: 'BLEND'
	};
	/**
 * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#default-material
 */

	function createDefaultMaterial( cache ) {

		if ( cache[ 'DefaultMaterial' ] === undefined ) {

			cache[ 'DefaultMaterial' ] = new THREE.MeshStandardMaterial( {
				color: 0xFFFFFF,
				emissive: 0x000000,
				metalness: 1,
				roughness: 1,
				transparent: false,
				depthTest: true,
				side: THREE.FrontSide
			} );

		}

		return cache[ 'DefaultMaterial' ];

	}

	function addUnknownExtensionsToUserData( knownExtensions, object, objectDef ) {

		// Add unknown glTF extensions to an object's userData.
		for ( const name in objectDef.extensions ) {

			if ( knownExtensions[ name ] === undefined ) {

				object.userData.gltfExtensions = object.userData.gltfExtensions || {};
				object.userData.gltfExtensions[ name ] = objectDef.extensions[ name ];

			}

		}

	}
	/**
 * @param {Object3D|Material|BufferGeometry} object
 * @param {GLTF.definition} gltfDef
 */


	function assignExtrasToUserData( object, gltfDef ) {

		if ( gltfDef.extras !== undefined ) {

			if ( typeof gltfDef.extras === 'object' ) {

				Object.assign( object.userData, gltfDef.extras );

			} else {

				console.warn( 'THREE.GLTFLoader: Ignoring primitive type .extras, ' + gltfDef.extras );

			}

		}

	}
	/**
 * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#morph-targets
 *
 * @param {BufferGeometry} geometry
 * @param {Array<GLTF.Target>} targets
 * @param {GLTFParser} parser
 * @return {Promise<BufferGeometry>}
 */


	function addMorphTargets( geometry, targets, parser ) {

		let hasMorphPosition = false;
		let hasMorphNormal = false;

		for ( let i = 0, il = targets.length; i < il; i ++ ) {

			const target = targets[ i ];
			if ( target.POSITION !== undefined ) hasMorphPosition = true;
			if ( target.NORMAL !== undefined ) hasMorphNormal = true;
			if ( hasMorphPosition && hasMorphNormal ) break;

		}

		if ( ! hasMorphPosition && ! hasMorphNormal ) return Promise.resolve( geometry );
		const pendingPositionAccessors = [];
		const pendingNormalAccessors = [];

		for ( let i = 0, il = targets.length; i < il; i ++ ) {

			const target = targets[ i ];

			if ( hasMorphPosition ) {

				const pendingAccessor = target.POSITION !== undefined ? parser.getDependency( 'accessor', target.POSITION ) : geometry.attributes.position;
				pendingPositionAccessors.push( pendingAccessor );

			}

			if ( hasMorphNormal ) {

				const pendingAccessor = target.NORMAL !== undefined ? parser.getDependency( 'accessor', target.NORMAL ) : geometry.attributes.normal;
				pendingNormalAccessors.push( pendingAccessor );

			}

		}

		return Promise.all( [ Promise.all( pendingPositionAccessors ), Promise.all( pendingNormalAccessors ) ] ).then( function ( accessors ) {

			const morphPositions = accessors[ 0 ];
			const morphNormals = accessors[ 1 ];
			if ( hasMorphPosition ) geometry.morphAttributes.position = morphPositions;
			if ( hasMorphNormal ) geometry.morphAttributes.normal = morphNormals;
			geometry.morphTargetsRelative = true;
			return geometry;

		} );

	}
	/**
 * @param {Mesh} mesh
 * @param {GLTF.Mesh} meshDef
 */


	function updateMorphTargets( mesh, meshDef ) {

		mesh.updateMorphTargets();

		if ( meshDef.weights !== undefined ) {

			for ( let i = 0, il = meshDef.weights.length; i < il; i ++ ) {

				mesh.morphTargetInfluences[ i ] = meshDef.weights[ i ];

			}

		} // .extras has user-defined data, so check that .extras.targetNames is an array.


		if ( meshDef.extras && Array.isArray( meshDef.extras.targetNames ) ) {

			const targetNames = meshDef.extras.targetNames;

			if ( mesh.morphTargetInfluences.length === targetNames.length ) {

				mesh.morphTargetDictionary = {};

				for ( let i = 0, il = targetNames.length; i < il; i ++ ) {

					mesh.morphTargetDictionary[ targetNames[ i ] ] = i;

				}

			} else {

				console.warn( 'THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.' );

			}

		}

	}

	function createPrimitiveKey( primitiveDef ) {

		const dracoExtension = primitiveDef.extensions && primitiveDef.extensions[ EXTENSIONS.KHR_DRACO_MESH_COMPRESSION ];
		let geometryKey;

		if ( dracoExtension ) {

			geometryKey = 'draco:' + dracoExtension.bufferView + ':' + dracoExtension.indices + ':' + createAttributesKey( dracoExtension.attributes );

		} else {

			geometryKey = primitiveDef.indices + ':' + createAttributesKey( primitiveDef.attributes ) + ':' + primitiveDef.mode;

		}

		return geometryKey;

	}

	function createAttributesKey( attributes ) {

		let attributesKey = '';
		const keys = Object.keys( attributes ).sort();

		for ( let i = 0, il = keys.length; i < il; i ++ ) {

			attributesKey += keys[ i ] + ':' + attributes[ keys[ i ] ] + ';';

		}

		return attributesKey;

	}

	function getNormalizedComponentScale( constructor ) {

		// Reference:
		// https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_mesh_quantization#encoding-quantized-data
		switch ( constructor ) {

			case Int8Array:
				return 1 / 127;

			case Uint8Array:
				return 1 / 255;

			case Int16Array:
				return 1 / 32767;

			case Uint16Array:
				return 1 / 65535;

			default:
				throw new Error( 'THREE.GLTFLoader: Unsupported normalized accessor component type.' );

		}

	}
	/* GLTF PARSER */


	class GLTFParser {

		constructor( json = {}, options = {} ) {

			this.json = json;
			this.extensions = {};
			this.plugins = {};
			this.options = options; // loader object cache

			this.cache = new GLTFRegistry(); // associations between Three.js objects and glTF elements

			this.associations = new Map(); // THREE.BufferGeometry caching

			this.primitiveCache = {}; // THREE.Object3D instance caches

			this.meshCache = {
				refs: {},
				uses: {}
			};
			this.cameraCache = {
				refs: {},
				uses: {}
			};
			this.lightCache = {
				refs: {},
				uses: {}
			};
			this.textureCache = {}; // Track node names, to ensure no duplicates

			this.nodeNamesUsed = {}; // Use an THREE.ImageBitmapLoader if imageBitmaps are supported. Moves much of the
			// expensive work of uploading a texture to the GPU off the main thread.

			if ( typeof createImageBitmap !== 'undefined' && /Firefox|^((?!chrome|android).)*safari/i.test( navigator.userAgent ) === false ) {

				this.textureLoader = new THREE.ImageBitmapLoader( this.options.manager );

			} else {

				this.textureLoader = new THREE.TextureLoader( this.options.manager );

			}

			this.textureLoader.setCrossOrigin( this.options.crossOrigin );
			this.textureLoader.setRequestHeader( this.options.requestHeader );
			this.fileLoader = new THREE.FileLoader( this.options.manager );
			this.fileLoader.setResponseType( 'arraybuffer' );

			if ( this.options.crossOrigin === 'use-credentials' ) {

				this.fileLoader.setWithCredentials( true );

			}

		}

		setExtensions( extensions ) {

			this.extensions = extensions;

		}

		setPlugins( plugins ) {

			this.plugins = plugins;

		}

		parse( onLoad, onError ) {

			const parser = this;
			const json = this.json;
			const extensions = this.extensions; // Clear the loader cache

			this.cache.removeAll(); // Mark the special nodes/meshes in json for efficient parse

			this._invokeAll( function ( ext ) {

				return ext._markDefs && ext._markDefs();

			} );

			Promise.all( this._invokeAll( function ( ext ) {

				return ext.beforeRoot && ext.beforeRoot();

			} ) ).then( function () {

				return Promise.all( [ parser.getDependencies( 'scene' ), parser.getDependencies( 'animation' ), parser.getDependencies( 'camera' ) ] );

			} ).then( function ( dependencies ) {

				const result = {
					scene: dependencies[ 0 ][ json.scene || 0 ],
					scenes: dependencies[ 0 ],
					animations: dependencies[ 1 ],
					cameras: dependencies[ 2 ],
					asset: json.asset,
					parser: parser,
					userData: {}
				};
				addUnknownExtensionsToUserData( extensions, result, json );
				assignExtrasToUserData( result, json );
				Promise.all( parser._invokeAll( function ( ext ) {

					return ext.afterRoot && ext.afterRoot( result );

				} ) ).then( function () {

					onLoad( result );

				} );

			} ).catch( onError );

		}
		/**
   * Marks the special nodes/meshes in json for efficient parse.
   */


		_markDefs() {

			const nodeDefs = this.json.nodes || [];
			const skinDefs = this.json.skins || [];
			const meshDefs = this.json.meshes || []; // Nothing in the node definition indicates whether it is a THREE.Bone or an
			// THREE.Object3D. Use the skins' joint references to mark bones.

			for ( let skinIndex = 0, skinLength = skinDefs.length; skinIndex < skinLength; skinIndex ++ ) {

				const joints = skinDefs[ skinIndex ].joints;

				for ( let i = 0, il = joints.length; i < il; i ++ ) {

					nodeDefs[ joints[ i ] ].isBone = true;

				}

			} // Iterate over all nodes, marking references to shared resources,
			// as well as skeleton joints.


			for ( let nodeIndex = 0, nodeLength = nodeDefs.length; nodeIndex < nodeLength; nodeIndex ++ ) {

				const nodeDef = nodeDefs[ nodeIndex ];

				if ( nodeDef.mesh !== undefined ) {

					this._addNodeRef( this.meshCache, nodeDef.mesh ); // Nothing in the mesh definition indicates whether it is
					// a THREE.SkinnedMesh or THREE.Mesh. Use the node's mesh reference
					// to mark THREE.SkinnedMesh if node has skin.


					if ( nodeDef.skin !== undefined ) {

						meshDefs[ nodeDef.mesh ].isSkinnedMesh = true;

					}

				}

				if ( nodeDef.camera !== undefined ) {

					this._addNodeRef( this.cameraCache, nodeDef.camera );

				}

			}

		}
		/**
   * Counts references to shared node / THREE.Object3D resources. These resources
   * can be reused, or "instantiated", at multiple nodes in the scene
   * hierarchy. THREE.Mesh, Camera, and Light instances are instantiated and must
   * be marked. Non-scenegraph resources (like Materials, Geometries, and
   * Textures) can be reused directly and are not marked here.
   *
   * Example: CesiumMilkTruck sample model reuses "Wheel" meshes.
   */


		_addNodeRef( cache, index ) {

			if ( index === undefined ) return;

			if ( cache.refs[ index ] === undefined ) {

				cache.refs[ index ] = cache.uses[ index ] = 0;

			}

			cache.refs[ index ] ++;

		}
		/** Returns a reference to a shared resource, cloning it if necessary. */


		_getNodeRef( cache, index, object ) {

			if ( cache.refs[ index ] <= 1 ) return object;
			const ref = object.clone(); // Propagates mappings to the cloned object, prevents mappings on the
			// original object from being lost.

			const updateMappings = ( original, clone ) => {

				const mappings = this.associations.get( original );

				if ( mappings != null ) {

					this.associations.set( clone, mappings );

				}

				for ( const [ i, child ] of original.children.entries() ) {

					updateMappings( child, clone.children[ i ] );

				}

			};

			updateMappings( object, ref );
			ref.name += '_instance_' + cache.uses[ index ] ++;
			return ref;

		}

		_invokeOne( func ) {

			const extensions = Object.values( this.plugins );
			extensions.push( this );

			for ( let i = 0; i < extensions.length; i ++ ) {

				const result = func( extensions[ i ] );
				if ( result ) return result;

			}

			return null;

		}

		_invokeAll( func ) {

			const extensions = Object.values( this.plugins );
			extensions.unshift( this );
			const pending = [];

			for ( let i = 0; i < extensions.length; i ++ ) {

				const result = func( extensions[ i ] );
				if ( result ) pending.push( result );

			}

			return pending;

		}
		/**
   * Requests the specified dependency asynchronously, with caching.
   * @param {string} type
   * @param {number} index
   * @return {Promise<Object3D|Material|THREE.Texture|AnimationClip|ArrayBuffer|Object>}
   */


		getDependency( type, index ) {

			const cacheKey = type + ':' + index;
			let dependency = this.cache.get( cacheKey );

			if ( ! dependency ) {

				switch ( type ) {

					case 'scene':
						dependency = this.loadScene( index );
						break;

					case 'node':
						dependency = this.loadNode( index );
						break;

					case 'mesh':
						dependency = this._invokeOne( function ( ext ) {

							return ext.loadMesh && ext.loadMesh( index );

						} );
						break;

					case 'accessor':
						dependency = this.loadAccessor( index );
						break;

					case 'bufferView':
						dependency = this._invokeOne( function ( ext ) {

							return ext.loadBufferView && ext.loadBufferView( index );

						} );
						break;

					case 'buffer':
						dependency = this.loadBuffer( index );
						break;

					case 'material':
						dependency = this._invokeOne( function ( ext ) {

							return ext.loadMaterial && ext.loadMaterial( index );

						} );
						break;

					case 'texture':
						dependency = this._invokeOne( function ( ext ) {

							return ext.loadTexture && ext.loadTexture( index );

						} );
						break;

					case 'skin':
						dependency = this.loadSkin( index );
						break;

					case 'animation':
						dependency = this.loadAnimation( index );
						break;

					case 'camera':
						dependency = this.loadCamera( index );
						break;

					default:
						throw new Error( 'Unknown type: ' + type );

				}

				this.cache.add( cacheKey, dependency );

			}

			return dependency;

		}
		/**
   * Requests all dependencies of the specified type asynchronously, with caching.
   * @param {string} type
   * @return {Promise<Array<Object>>}
   */


		getDependencies( type ) {

			let dependencies = this.cache.get( type );

			if ( ! dependencies ) {

				const parser = this;
				const defs = this.json[ type + ( type === 'mesh' ? 'es' : 's' ) ] || [];
				dependencies = Promise.all( defs.map( function ( def, index ) {

					return parser.getDependency( type, index );

				} ) );
				this.cache.add( type, dependencies );

			}

			return dependencies;

		}
		/**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#buffers-and-buffer-views
   * @param {number} bufferIndex
   * @return {Promise<ArrayBuffer>}
   */


		loadBuffer( bufferIndex ) {

			const bufferDef = this.json.buffers[ bufferIndex ];
			const loader = this.fileLoader;

			if ( bufferDef.type && bufferDef.type !== 'arraybuffer' ) {

				throw new Error( 'THREE.GLTFLoader: ' + bufferDef.type + ' buffer type is not supported.' );

			} // If present, GLB container is required to be the first buffer.


			if ( bufferDef.uri === undefined && bufferIndex === 0 ) {

				return Promise.resolve( this.extensions[ EXTENSIONS.KHR_BINARY_GLTF ].body );

			}

			const options = this.options;
			return new Promise( function ( resolve, reject ) {

				loader.load( THREE.LoaderUtils.resolveURL( bufferDef.uri, options.path ), resolve, undefined, function () {

					reject( new Error( 'THREE.GLTFLoader: Failed to load buffer "' + bufferDef.uri + '".' ) );

				} );

			} );

		}
		/**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#buffers-and-buffer-views
   * @param {number} bufferViewIndex
   * @return {Promise<ArrayBuffer>}
   */


		loadBufferView( bufferViewIndex ) {

			const bufferViewDef = this.json.bufferViews[ bufferViewIndex ];
			return this.getDependency( 'buffer', bufferViewDef.buffer ).then( function ( buffer ) {

				const byteLength = bufferViewDef.byteLength || 0;
				const byteOffset = bufferViewDef.byteOffset || 0;
				return buffer.slice( byteOffset, byteOffset + byteLength );

			} );

		}
		/**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#accessors
   * @param {number} accessorIndex
   * @return {Promise<BufferAttribute|InterleavedBufferAttribute>}
   */


		loadAccessor( accessorIndex ) {

			const parser = this;
			const json = this.json;
			const accessorDef = this.json.accessors[ accessorIndex ];

			if ( accessorDef.bufferView === undefined && accessorDef.sparse === undefined ) {

				// Ignore empty accessors, which may be used to declare runtime
				// information about attributes coming from another source (e.g. Draco
				// compression extension).
				return Promise.resolve( null );

			}

			const pendingBufferViews = [];

			if ( accessorDef.bufferView !== undefined ) {

				pendingBufferViews.push( this.getDependency( 'bufferView', accessorDef.bufferView ) );

			} else {

				pendingBufferViews.push( null );

			}

			if ( accessorDef.sparse !== undefined ) {

				pendingBufferViews.push( this.getDependency( 'bufferView', accessorDef.sparse.indices.bufferView ) );
				pendingBufferViews.push( this.getDependency( 'bufferView', accessorDef.sparse.values.bufferView ) );

			}

			return Promise.all( pendingBufferViews ).then( function ( bufferViews ) {

				const bufferView = bufferViews[ 0 ];
				const itemSize = WEBGL_TYPE_SIZES[ accessorDef.type ];
				const TypedArray = WEBGL_COMPONENT_TYPES[ accessorDef.componentType ]; // For VEC3: itemSize is 3, elementBytes is 4, itemBytes is 12.

				const elementBytes = TypedArray.BYTES_PER_ELEMENT;
				const itemBytes = elementBytes * itemSize;
				const byteOffset = accessorDef.byteOffset || 0;
				const byteStride = accessorDef.bufferView !== undefined ? json.bufferViews[ accessorDef.bufferView ].byteStride : undefined;
				const normalized = accessorDef.normalized === true;
				let array, bufferAttribute; // The buffer is not interleaved if the stride is the item size in bytes.

				if ( byteStride && byteStride !== itemBytes ) {

					// Each "slice" of the buffer, as defined by 'count' elements of 'byteStride' bytes, gets its own THREE.InterleavedBuffer
					// This makes sure that IBA.count reflects accessor.count properly
					const ibSlice = Math.floor( byteOffset / byteStride );
					const ibCacheKey = 'InterleavedBuffer:' + accessorDef.bufferView + ':' + accessorDef.componentType + ':' + ibSlice + ':' + accessorDef.count;
					let ib = parser.cache.get( ibCacheKey );

					if ( ! ib ) {

						array = new TypedArray( bufferView, ibSlice * byteStride, accessorDef.count * byteStride / elementBytes ); // Integer parameters to IB/IBA are in array elements, not bytes.

						ib = new THREE.InterleavedBuffer( array, byteStride / elementBytes );
						parser.cache.add( ibCacheKey, ib );

					}

					bufferAttribute = new THREE.InterleavedBufferAttribute( ib, itemSize, byteOffset % byteStride / elementBytes, normalized );

				} else {

					if ( bufferView === null ) {

						array = new TypedArray( accessorDef.count * itemSize );

					} else {

						array = new TypedArray( bufferView, byteOffset, accessorDef.count * itemSize );

					}

					bufferAttribute = new THREE.BufferAttribute( array, itemSize, normalized );

				} // https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#sparse-accessors


				if ( accessorDef.sparse !== undefined ) {

					const itemSizeIndices = WEBGL_TYPE_SIZES.SCALAR;
					const TypedArrayIndices = WEBGL_COMPONENT_TYPES[ accessorDef.sparse.indices.componentType ];
					const byteOffsetIndices = accessorDef.sparse.indices.byteOffset || 0;
					const byteOffsetValues = accessorDef.sparse.values.byteOffset || 0;
					const sparseIndices = new TypedArrayIndices( bufferViews[ 1 ], byteOffsetIndices, accessorDef.sparse.count * itemSizeIndices );
					const sparseValues = new TypedArray( bufferViews[ 2 ], byteOffsetValues, accessorDef.sparse.count * itemSize );

					if ( bufferView !== null ) {

						// Avoid modifying the original ArrayBuffer, if the bufferView wasn't initialized with zeroes.
						bufferAttribute = new THREE.BufferAttribute( bufferAttribute.array.slice(), bufferAttribute.itemSize, bufferAttribute.normalized );

					}

					for ( let i = 0, il = sparseIndices.length; i < il; i ++ ) {

						const index = sparseIndices[ i ];
						bufferAttribute.setX( index, sparseValues[ i * itemSize ] );
						if ( itemSize >= 2 ) bufferAttribute.setY( index, sparseValues[ i * itemSize + 1 ] );
						if ( itemSize >= 3 ) bufferAttribute.setZ( index, sparseValues[ i * itemSize + 2 ] );
						if ( itemSize >= 4 ) bufferAttribute.setW( index, sparseValues[ i * itemSize + 3 ] );
						if ( itemSize >= 5 ) throw new Error( 'THREE.GLTFLoader: Unsupported itemSize in sparse THREE.BufferAttribute.' );

					}

				}

				return bufferAttribute;

			} );

		}
		/**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#textures
   * @param {number} textureIndex
   * @return {Promise<THREE.Texture>}
   */


		loadTexture( textureIndex ) {

			const json = this.json;
			const options = this.options;
			const textureDef = json.textures[ textureIndex ];
			const source = json.images[ textureDef.source ];
			let loader = this.textureLoader;

			if ( source.uri ) {

				const handler = options.manager.getHandler( source.uri );
				if ( handler !== null ) loader = handler;

			}

			return this.loadTextureImage( textureIndex, source, loader );

		}

		loadTextureImage( textureIndex, source, loader ) {

			const parser = this;
			const json = this.json;
			const options = this.options;
			const textureDef = json.textures[ textureIndex ];
			const cacheKey = ( source.uri || source.bufferView ) + ':' + textureDef.sampler;

			if ( this.textureCache[ cacheKey ] ) {

				// See https://github.com/mrdoob/three.js/issues/21559.
				return this.textureCache[ cacheKey ];

			}

			const URL = self.URL || self.webkitURL;
			let sourceURI = source.uri || '';
			let isObjectURL = false;

			if ( source.bufferView !== undefined ) {

				// Load binary image data from bufferView, if provided.
				sourceURI = parser.getDependency( 'bufferView', source.bufferView ).then( function ( bufferView ) {

					isObjectURL = true;
					const blob = new Blob( [ bufferView ], {
						type: source.mimeType
					} );
					sourceURI = URL.createObjectURL( blob );
					return sourceURI;

				} );

			} else if ( source.uri === undefined ) {

				throw new Error( 'THREE.GLTFLoader: Image ' + textureIndex + ' is missing URI and bufferView' );

			}

			const promise = Promise.resolve( sourceURI ).then( function ( sourceURI ) {

				return new Promise( function ( resolve, reject ) {

					let onLoad = resolve;

					if ( loader.isImageBitmapLoader === true ) {

						onLoad = function ( imageBitmap ) {

							const texture = new THREE.Texture( imageBitmap );
							texture.needsUpdate = true;
							resolve( texture );

						};

					}

					loader.load( THREE.LoaderUtils.resolveURL( sourceURI, options.path ), onLoad, undefined, reject );

				} );

			} ).then( function ( texture ) {

				// Clean up resources and configure THREE.Texture.
				if ( isObjectURL === true ) {

					URL.revokeObjectURL( sourceURI );

				}

				texture.flipY = false;
				if ( textureDef.name ) texture.name = textureDef.name;
				const samplers = json.samplers || {};
				const sampler = samplers[ textureDef.sampler ] || {};
				texture.magFilter = WEBGL_FILTERS[ sampler.magFilter ] || THREE.LinearFilter;
				texture.minFilter = WEBGL_FILTERS[ sampler.minFilter ] || THREE.LinearMipmapLinearFilter;
				texture.wrapS = WEBGL_WRAPPINGS[ sampler.wrapS ] || THREE.RepeatWrapping;
				texture.wrapT = WEBGL_WRAPPINGS[ sampler.wrapT ] || THREE.RepeatWrapping;
				parser.associations.set( texture, {
					textures: textureIndex
				} );
				return texture;

			} ).catch( function () {

				console.error( 'THREE.GLTFLoader: Couldn\'t load texture', sourceURI );
				return null;

			} );
			this.textureCache[ cacheKey ] = promise;
			return promise;

		}
		/**
   * Asynchronously assigns a texture to the given material parameters.
   * @param {Object} materialParams
   * @param {string} mapName
   * @param {Object} mapDef
   * @return {Promise<Texture>}
   */


		assignTexture( materialParams, mapName, mapDef ) {

			const parser = this;
			return this.getDependency( 'texture', mapDef.index ).then( function ( texture ) {

				// Materials sample aoMap from UV set 1 and other maps from UV set 0 - this can't be configured
				// However, we will copy UV set 0 to UV set 1 on demand for aoMap
				if ( mapDef.texCoord !== undefined && mapDef.texCoord != 0 && ! ( mapName === 'aoMap' && mapDef.texCoord == 1 ) ) {

					console.warn( 'THREE.GLTFLoader: Custom UV set ' + mapDef.texCoord + ' for texture ' + mapName + ' not yet supported.' );

				}

				if ( parser.extensions[ EXTENSIONS.KHR_TEXTURE_TRANSFORM ] ) {

					const transform = mapDef.extensions !== undefined ? mapDef.extensions[ EXTENSIONS.KHR_TEXTURE_TRANSFORM ] : undefined;

					if ( transform ) {

						const gltfReference = parser.associations.get( texture );
						texture = parser.extensions[ EXTENSIONS.KHR_TEXTURE_TRANSFORM ].extendTexture( texture, transform );
						parser.associations.set( texture, gltfReference );

					}

				}

				materialParams[ mapName ] = texture;
				return texture;

			} );

		}
		/**
   * Assigns final material to a THREE.Mesh, THREE.Line, or THREE.Points instance. The instance
   * already has a material (generated from the glTF material options alone)
   * but reuse of the same glTF material may require multiple threejs materials
   * to accommodate different primitive types, defines, etc. New materials will
   * be created if necessary, and reused from a cache.
   * @param  {Object3D} mesh THREE.Mesh, THREE.Line, or THREE.Points instance.
   */


		assignFinalMaterial( mesh ) {

			const geometry = mesh.geometry;
			let material = mesh.material;
			const useDerivativeTangents = geometry.attributes.tangent === undefined;
			const useVertexColors = geometry.attributes.color !== undefined;
			const useFlatShading = geometry.attributes.normal === undefined;

			if ( mesh.isPoints ) {

				const cacheKey = 'PointsMaterial:' + material.uuid;
				let pointsMaterial = this.cache.get( cacheKey );

				if ( ! pointsMaterial ) {

					pointsMaterial = new THREE.PointsMaterial();
					THREE.Material.prototype.copy.call( pointsMaterial, material );
					pointsMaterial.color.copy( material.color );
					pointsMaterial.map = material.map;
					pointsMaterial.sizeAttenuation = false; // glTF spec says points should be 1px

					this.cache.add( cacheKey, pointsMaterial );

				}

				material = pointsMaterial;

			} else if ( mesh.isLine ) {

				const cacheKey = 'LineBasicMaterial:' + material.uuid;
				let lineMaterial = this.cache.get( cacheKey );

				if ( ! lineMaterial ) {

					lineMaterial = new THREE.LineBasicMaterial();
					THREE.Material.prototype.copy.call( lineMaterial, material );
					lineMaterial.color.copy( material.color );
					this.cache.add( cacheKey, lineMaterial );

				}

				material = lineMaterial;

			} // Clone the material if it will be modified


			if ( useDerivativeTangents || useVertexColors || useFlatShading ) {

				let cacheKey = 'ClonedMaterial:' + material.uuid + ':';
				if ( material.isGLTFSpecularGlossinessMaterial ) cacheKey += 'specular-glossiness:';
				if ( useDerivativeTangents ) cacheKey += 'derivative-tangents:';
				if ( useVertexColors ) cacheKey += 'vertex-colors:';
				if ( useFlatShading ) cacheKey += 'flat-shading:';
				let cachedMaterial = this.cache.get( cacheKey );

				if ( ! cachedMaterial ) {

					cachedMaterial = material.clone();
					if ( useVertexColors ) cachedMaterial.vertexColors = true;
					if ( useFlatShading ) cachedMaterial.flatShading = true;

					if ( useDerivativeTangents ) {

						// https://github.com/mrdoob/three.js/issues/11438#issuecomment-507003995
						if ( cachedMaterial.normalScale ) cachedMaterial.normalScale.y *= - 1;
						if ( cachedMaterial.clearcoatNormalScale ) cachedMaterial.clearcoatNormalScale.y *= - 1;

					}

					this.cache.add( cacheKey, cachedMaterial );
					this.associations.set( cachedMaterial, this.associations.get( material ) );

				}

				material = cachedMaterial;

			} // workarounds for mesh and geometry


			if ( material.aoMap && geometry.attributes.uv2 === undefined && geometry.attributes.uv !== undefined ) {

				geometry.setAttribute( 'uv2', geometry.attributes.uv );

			}

			mesh.material = material;

		}

		getMaterialType() {

			return THREE.MeshStandardMaterial;

		}
		/**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#materials
   * @param {number} materialIndex
   * @return {Promise<Material>}
   */


		loadMaterial( materialIndex ) {

			const parser = this;
			const json = this.json;
			const extensions = this.extensions;
			const materialDef = json.materials[ materialIndex ];
			let materialType;
			const materialParams = {};
			const materialExtensions = materialDef.extensions || {};
			const pending = [];

			if ( materialExtensions[ EXTENSIONS.KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS ] ) {

				const sgExtension = extensions[ EXTENSIONS.KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS ];
				materialType = sgExtension.getMaterialType();
				pending.push( sgExtension.extendParams( materialParams, materialDef, parser ) );

			} else if ( materialExtensions[ EXTENSIONS.KHR_MATERIALS_UNLIT ] ) {

				const kmuExtension = extensions[ EXTENSIONS.KHR_MATERIALS_UNLIT ];
				materialType = kmuExtension.getMaterialType();
				pending.push( kmuExtension.extendParams( materialParams, materialDef, parser ) );

			} else {

				// Specification:
				// https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#metallic-roughness-material
				const metallicRoughness = materialDef.pbrMetallicRoughness || {};
				materialParams.color = new THREE.Color( 1.0, 1.0, 1.0 );
				materialParams.opacity = 1.0;

				if ( Array.isArray( metallicRoughness.baseColorFactor ) ) {

					const array = metallicRoughness.baseColorFactor;
					materialParams.color.fromArray( array );
					materialParams.opacity = array[ 3 ];

				}

				if ( metallicRoughness.baseColorTexture !== undefined ) {

					pending.push( parser.assignTexture( materialParams, 'map', metallicRoughness.baseColorTexture ) );

				}

				materialParams.metalness = metallicRoughness.metallicFactor !== undefined ? metallicRoughness.metallicFactor : 1.0;
				materialParams.roughness = metallicRoughness.roughnessFactor !== undefined ? metallicRoughness.roughnessFactor : 1.0;

				if ( metallicRoughness.metallicRoughnessTexture !== undefined ) {

					pending.push( parser.assignTexture( materialParams, 'metalnessMap', metallicRoughness.metallicRoughnessTexture ) );
					pending.push( parser.assignTexture( materialParams, 'roughnessMap', metallicRoughness.metallicRoughnessTexture ) );

				}

				materialType = this._invokeOne( function ( ext ) {

					return ext.getMaterialType && ext.getMaterialType( materialIndex );

				} );
				pending.push( Promise.all( this._invokeAll( function ( ext ) {

					return ext.extendMaterialParams && ext.extendMaterialParams( materialIndex, materialParams );

				} ) ) );

			}

			if ( materialDef.doubleSided === true ) {

				materialParams.side = THREE.DoubleSide;

			}

			const alphaMode = materialDef.alphaMode || ALPHA_MODES.OPAQUE;

			if ( alphaMode === ALPHA_MODES.BLEND ) {

				materialParams.transparent = true; // See: https://github.com/mrdoob/three.js/issues/17706

				materialParams.depthWrite = false;

			} else {

				materialParams.transparent = false;

				if ( alphaMode === ALPHA_MODES.MASK ) {

					materialParams.alphaTest = materialDef.alphaCutoff !== undefined ? materialDef.alphaCutoff : 0.5;

				}

			}

			if ( materialDef.normalTexture !== undefined && materialType !== THREE.MeshBasicMaterial ) {

				pending.push( parser.assignTexture( materialParams, 'normalMap', materialDef.normalTexture ) );
				materialParams.normalScale = new THREE.Vector2( 1, 1 );

				if ( materialDef.normalTexture.scale !== undefined ) {

					const scale = materialDef.normalTexture.scale;
					materialParams.normalScale.set( scale, scale );

				}

			}

			if ( materialDef.occlusionTexture !== undefined && materialType !== THREE.MeshBasicMaterial ) {

				pending.push( parser.assignTexture( materialParams, 'aoMap', materialDef.occlusionTexture ) );

				if ( materialDef.occlusionTexture.strength !== undefined ) {

					materialParams.aoMapIntensity = materialDef.occlusionTexture.strength;

				}

			}

			if ( materialDef.emissiveFactor !== undefined && materialType !== THREE.MeshBasicMaterial ) {

				materialParams.emissive = new THREE.Color().fromArray( materialDef.emissiveFactor );

			}

			if ( materialDef.emissiveTexture !== undefined && materialType !== THREE.MeshBasicMaterial ) {

				pending.push( parser.assignTexture( materialParams, 'emissiveMap', materialDef.emissiveTexture ) );

			}

			return Promise.all( pending ).then( function () {

				let material;

				if ( materialType === GLTFMeshStandardSGMaterial ) {

					material = extensions[ EXTENSIONS.KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS ].createMaterial( materialParams );

				} else {

					material = new materialType( materialParams );

				}

				if ( materialDef.name ) material.name = materialDef.name; // baseColorTexture, emissiveTexture, and specularGlossinessTexture use sRGB encoding.

				if ( material.map ) material.map.encoding = THREE.sRGBEncoding;
				if ( material.emissiveMap ) material.emissiveMap.encoding = THREE.sRGBEncoding;
				assignExtrasToUserData( material, materialDef );
				parser.associations.set( material, {
					materials: materialIndex
				} );
				if ( materialDef.extensions ) addUnknownExtensionsToUserData( extensions, material, materialDef );
				return material;

			} );

		}
		/** When THREE.Object3D instances are targeted by animation, they need unique names. */


		createUniqueName( originalName ) {

			const sanitizedName = THREE.PropertyBinding.sanitizeNodeName( originalName || '' );
			let name = sanitizedName;

			for ( let i = 1; this.nodeNamesUsed[ name ]; ++ i ) {

				name = sanitizedName + '_' + i;

			}

			this.nodeNamesUsed[ name ] = true;
			return name;

		}
		/**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#geometry
   *
   * Creates BufferGeometries from primitives.
   *
   * @param {Array<GLTF.Primitive>} primitives
   * @return {Promise<Array<BufferGeometry>>}
   */


		loadGeometries( primitives ) {

			const parser = this;
			const extensions = this.extensions;
			const cache = this.primitiveCache;

			function createDracoPrimitive( primitive ) {

				return extensions[ EXTENSIONS.KHR_DRACO_MESH_COMPRESSION ].decodePrimitive( primitive, parser ).then( function ( geometry ) {

					return addPrimitiveAttributes( geometry, primitive, parser );

				} );

			}

			const pending = [];

			for ( let i = 0, il = primitives.length; i < il; i ++ ) {

				const primitive = primitives[ i ];
				const cacheKey = createPrimitiveKey( primitive ); // See if we've already created this geometry

				const cached = cache[ cacheKey ];

				if ( cached ) {

					// Use the cached geometry if it exists
					pending.push( cached.promise );

				} else {

					let geometryPromise;

					if ( primitive.extensions && primitive.extensions[ EXTENSIONS.KHR_DRACO_MESH_COMPRESSION ] ) {

						// Use DRACO geometry if available
						geometryPromise = createDracoPrimitive( primitive );

					} else {

						// Otherwise create a new geometry
						geometryPromise = addPrimitiveAttributes( new THREE.BufferGeometry(), primitive, parser );

					} // Cache this geometry


					cache[ cacheKey ] = {
						primitive: primitive,
						promise: geometryPromise
					};
					pending.push( geometryPromise );

				}

			}

			return Promise.all( pending );

		}
		/**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#meshes
   * @param {number} meshIndex
   * @return {Promise<Group|Mesh|SkinnedMesh>}
   */


		loadMesh( meshIndex ) {

			const parser = this;
			const json = this.json;
			const extensions = this.extensions;
			const meshDef = json.meshes[ meshIndex ];
			const primitives = meshDef.primitives;
			const pending = [];

			for ( let i = 0, il = primitives.length; i < il; i ++ ) {

				const material = primitives[ i ].material === undefined ? createDefaultMaterial( this.cache ) : this.getDependency( 'material', primitives[ i ].material );
				pending.push( material );

			}

			pending.push( parser.loadGeometries( primitives ) );
			return Promise.all( pending ).then( function ( results ) {

				const materials = results.slice( 0, results.length - 1 );
				const geometries = results[ results.length - 1 ];
				const meshes = [];

				for ( let i = 0, il = geometries.length; i < il; i ++ ) {

					const geometry = geometries[ i ];
					const primitive = primitives[ i ]; // 1. create THREE.Mesh

					let mesh;
					const material = materials[ i ];

					if ( primitive.mode === WEBGL_CONSTANTS.TRIANGLES || primitive.mode === WEBGL_CONSTANTS.TRIANGLE_STRIP || primitive.mode === WEBGL_CONSTANTS.TRIANGLE_FAN || primitive.mode === undefined ) {

						// .isSkinnedMesh isn't in glTF spec. See ._markDefs()
						mesh = meshDef.isSkinnedMesh === true ? new THREE.SkinnedMesh( geometry, material ) : new THREE.Mesh( geometry, material );

						if ( mesh.isSkinnedMesh === true && ! mesh.geometry.attributes.skinWeight.normalized ) {

							// we normalize floating point skin weight array to fix malformed assets (see #15319)
							// it's important to skip this for non-float32 data since normalizeSkinWeights assumes non-normalized inputs
							mesh.normalizeSkinWeights();

						}

						if ( primitive.mode === WEBGL_CONSTANTS.TRIANGLE_STRIP ) {

							mesh.geometry = toTrianglesDrawMode( mesh.geometry, THREE.TriangleStripDrawMode );

						} else if ( primitive.mode === WEBGL_CONSTANTS.TRIANGLE_FAN ) {

							mesh.geometry = toTrianglesDrawMode( mesh.geometry, THREE.TriangleFanDrawMode );

						}

					} else if ( primitive.mode === WEBGL_CONSTANTS.LINES ) {

						mesh = new THREE.LineSegments( geometry, material );

					} else if ( primitive.mode === WEBGL_CONSTANTS.LINE_STRIP ) {

						mesh = new THREE.Line( geometry, material );

					} else if ( primitive.mode === WEBGL_CONSTANTS.LINE_LOOP ) {

						mesh = new THREE.LineLoop( geometry, material );

					} else if ( primitive.mode === WEBGL_CONSTANTS.POINTS ) {

						mesh = new THREE.Points( geometry, material );

					} else {

						throw new Error( 'THREE.GLTFLoader: Primitive mode unsupported: ' + primitive.mode );

					}

					if ( Object.keys( mesh.geometry.morphAttributes ).length > 0 ) {

						updateMorphTargets( mesh, meshDef );

					}

					mesh.name = parser.createUniqueName( meshDef.name || 'mesh_' + meshIndex );
					assignExtrasToUserData( mesh, meshDef );
					if ( primitive.extensions ) addUnknownExtensionsToUserData( extensions, mesh, primitive );
					parser.assignFinalMaterial( mesh );
					meshes.push( mesh );

				}

				for ( let i = 0, il = meshes.length; i < il; i ++ ) {

					parser.associations.set( meshes[ i ], {
						meshes: meshIndex,
						primitives: i
					} );

				}

				if ( meshes.length === 1 ) {

					return meshes[ 0 ];

				}

				const group = new THREE.Group();
				parser.associations.set( group, {
					meshes: meshIndex
				} );

				for ( let i = 0, il = meshes.length; i < il; i ++ ) {

					group.add( meshes[ i ] );

				}

				return group;

			} );

		}
		/**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#cameras
   * @param {number} cameraIndex
   * @return {Promise<THREE.Camera>}
   */


		loadCamera( cameraIndex ) {

			let camera;
			const cameraDef = this.json.cameras[ cameraIndex ];
			const params = cameraDef[ cameraDef.type ];

			if ( ! params ) {

				console.warn( 'THREE.GLTFLoader: Missing camera parameters.' );
				return;

			}

			if ( cameraDef.type === 'perspective' ) {

				camera = new THREE.PerspectiveCamera( THREE.MathUtils.radToDeg( params.yfov ), params.aspectRatio || 1, params.znear || 1, params.zfar || 2e6 );

			} else if ( cameraDef.type === 'orthographic' ) {

				camera = new THREE.OrthographicCamera( - params.xmag, params.xmag, params.ymag, - params.ymag, params.znear, params.zfar );

			}

			if ( cameraDef.name ) camera.name = this.createUniqueName( cameraDef.name );
			assignExtrasToUserData( camera, cameraDef );
			return Promise.resolve( camera );

		}
		/**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#skins
   * @param {number} skinIndex
   * @return {Promise<Object>}
   */


		loadSkin( skinIndex ) {

			const skinDef = this.json.skins[ skinIndex ];
			const skinEntry = {
				joints: skinDef.joints
			};

			if ( skinDef.inverseBindMatrices === undefined ) {

				return Promise.resolve( skinEntry );

			}

			return this.getDependency( 'accessor', skinDef.inverseBindMatrices ).then( function ( accessor ) {

				skinEntry.inverseBindMatrices = accessor;
				return skinEntry;

			} );

		}
		/**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#animations
   * @param {number} animationIndex
   * @return {Promise<AnimationClip>}
   */


		loadAnimation( animationIndex ) {

			const json = this.json;
			const animationDef = json.animations[ animationIndex ];
			const pendingNodes = [];
			const pendingInputAccessors = [];
			const pendingOutputAccessors = [];
			const pendingSamplers = [];
			const pendingTargets = [];

			for ( let i = 0, il = animationDef.channels.length; i < il; i ++ ) {

				const channel = animationDef.channels[ i ];
				const sampler = animationDef.samplers[ channel.sampler ];
				const target = channel.target;
				const name = target.node !== undefined ? target.node : target.id; // NOTE: target.id is deprecated.

				const input = animationDef.parameters !== undefined ? animationDef.parameters[ sampler.input ] : sampler.input;
				const output = animationDef.parameters !== undefined ? animationDef.parameters[ sampler.output ] : sampler.output;
				pendingNodes.push( this.getDependency( 'node', name ) );
				pendingInputAccessors.push( this.getDependency( 'accessor', input ) );
				pendingOutputAccessors.push( this.getDependency( 'accessor', output ) );
				pendingSamplers.push( sampler );
				pendingTargets.push( target );

			}

			return Promise.all( [ Promise.all( pendingNodes ), Promise.all( pendingInputAccessors ), Promise.all( pendingOutputAccessors ), Promise.all( pendingSamplers ), Promise.all( pendingTargets ) ] ).then( function ( dependencies ) {

				const nodes = dependencies[ 0 ];
				const inputAccessors = dependencies[ 1 ];
				const outputAccessors = dependencies[ 2 ];
				const samplers = dependencies[ 3 ];
				const targets = dependencies[ 4 ];
				const tracks = [];

				for ( let i = 0, il = nodes.length; i < il; i ++ ) {

					const node = nodes[ i ];
					const inputAccessor = inputAccessors[ i ];
					const outputAccessor = outputAccessors[ i ];
					const sampler = samplers[ i ];
					const target = targets[ i ];
					if ( node === undefined ) continue;
					node.updateMatrix();
					node.matrixAutoUpdate = true;
					let TypedKeyframeTrack;

					switch ( PATH_PROPERTIES[ target.path ] ) {

						case PATH_PROPERTIES.weights:
							TypedKeyframeTrack = THREE.NumberKeyframeTrack;
							break;

						case PATH_PROPERTIES.rotation:
							TypedKeyframeTrack = THREE.QuaternionKeyframeTrack;
							break;

						case PATH_PROPERTIES.position:
						case PATH_PROPERTIES.scale:
						default:
							TypedKeyframeTrack = THREE.VectorKeyframeTrack;
							break;

					}

					const targetName = node.name ? node.name : node.uuid;
					const interpolation = sampler.interpolation !== undefined ? INTERPOLATION[ sampler.interpolation ] : THREE.InterpolateLinear;
					const targetNames = [];

					if ( PATH_PROPERTIES[ target.path ] === PATH_PROPERTIES.weights ) {

						node.traverse( function ( object ) {

							if ( object.morphTargetInfluences ) {

								targetNames.push( object.name ? object.name : object.uuid );

							}

						} );

					} else {

						targetNames.push( targetName );

					}

					let outputArray = outputAccessor.array;

					if ( outputAccessor.normalized ) {

						const scale = getNormalizedComponentScale( outputArray.constructor );
						const scaled = new Float32Array( outputArray.length );

						for ( let j = 0, jl = outputArray.length; j < jl; j ++ ) {

							scaled[ j ] = outputArray[ j ] * scale;

						}

						outputArray = scaled;

					}

					for ( let j = 0, jl = targetNames.length; j < jl; j ++ ) {

						const track = new TypedKeyframeTrack( targetNames[ j ] + '.' + PATH_PROPERTIES[ target.path ], inputAccessor.array, outputArray, interpolation ); // Override interpolation with custom factory method.

						if ( sampler.interpolation === 'CUBICSPLINE' ) {

							track.createInterpolant = function InterpolantFactoryMethodGLTFCubicSpline( result ) {

								// A CUBICSPLINE keyframe in glTF has three output values for each input value,
								// representing inTangent, splineVertex, and outTangent. As a result, track.getValueSize()
								// must be divided by three to get the interpolant's sampleSize argument.
								const interpolantType = this instanceof THREE.QuaternionKeyframeTrack ? GLTFCubicSplineQuaternionInterpolant : GLTFCubicSplineInterpolant;
								return new interpolantType( this.times, this.values, this.getValueSize() / 3, result );

							}; // Mark as CUBICSPLINE. `track.getInterpolation()` doesn't support custom interpolants.


							track.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = true;

						}

						tracks.push( track );

					}

				}

				const name = animationDef.name ? animationDef.name : 'animation_' + animationIndex;
				return new THREE.AnimationClip( name, undefined, tracks );

			} );

		}

		createNodeMesh( nodeIndex ) {

			const json = this.json;
			const parser = this;
			const nodeDef = json.nodes[ nodeIndex ];
			if ( nodeDef.mesh === undefined ) return null;
			return parser.getDependency( 'mesh', nodeDef.mesh ).then( function ( mesh ) {

				const node = parser._getNodeRef( parser.meshCache, nodeDef.mesh, mesh ); // if weights are provided on the node, override weights on the mesh.


				if ( nodeDef.weights !== undefined ) {

					node.traverse( function ( o ) {

						if ( ! o.isMesh ) return;

						for ( let i = 0, il = nodeDef.weights.length; i < il; i ++ ) {

							o.morphTargetInfluences[ i ] = nodeDef.weights[ i ];

						}

					} );

				}

				return node;

			} );

		}
		/**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#nodes-and-hierarchy
   * @param {number} nodeIndex
   * @return {Promise<Object3D>}
   */


		loadNode( nodeIndex ) {

			const json = this.json;
			const extensions = this.extensions;
			const parser = this;
			const nodeDef = json.nodes[ nodeIndex ]; // reserve node's name before its dependencies, so the root has the intended name.

			const nodeName = nodeDef.name ? parser.createUniqueName( nodeDef.name ) : '';
			return function () {

				const pending = [];

				const meshPromise = parser._invokeOne( function ( ext ) {

					return ext.createNodeMesh && ext.createNodeMesh( nodeIndex );

				} );

				if ( meshPromise ) {

					pending.push( meshPromise );

				}

				if ( nodeDef.camera !== undefined ) {

					pending.push( parser.getDependency( 'camera', nodeDef.camera ).then( function ( camera ) {

						return parser._getNodeRef( parser.cameraCache, nodeDef.camera, camera );

					} ) );

				}

				parser._invokeAll( function ( ext ) {

					return ext.createNodeAttachment && ext.createNodeAttachment( nodeIndex );

				} ).forEach( function ( promise ) {

					pending.push( promise );

				} );

				return Promise.all( pending );

			}().then( function ( objects ) {

				let node; // .isBone isn't in glTF spec. See ._markDefs

				if ( nodeDef.isBone === true ) {

					node = new THREE.Bone();

				} else if ( objects.length > 1 ) {

					node = new THREE.Group();

				} else if ( objects.length === 1 ) {

					node = objects[ 0 ];

				} else {

					node = new THREE.Object3D();

				}

				if ( node !== objects[ 0 ] ) {

					for ( let i = 0, il = objects.length; i < il; i ++ ) {

						node.add( objects[ i ] );

					}

				}

				if ( nodeDef.name ) {

					node.userData.name = nodeDef.name;
					node.name = nodeName;

				}

				assignExtrasToUserData( node, nodeDef );
				if ( nodeDef.extensions ) addUnknownExtensionsToUserData( extensions, node, nodeDef );

				if ( nodeDef.matrix !== undefined ) {

					const matrix = new THREE.Matrix4();
					matrix.fromArray( nodeDef.matrix );
					node.applyMatrix4( matrix );

				} else {

					if ( nodeDef.translation !== undefined ) {

						node.position.fromArray( nodeDef.translation );

					}

					if ( nodeDef.rotation !== undefined ) {

						node.quaternion.fromArray( nodeDef.rotation );

					}

					if ( nodeDef.scale !== undefined ) {

						node.scale.fromArray( nodeDef.scale );

					}

				}

				if ( ! parser.associations.has( node ) ) {

					parser.associations.set( node, {} );

				}

				parser.associations.get( node ).nodes = nodeIndex;
				return node;

			} );

		}
		/**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#scenes
   * @param {number} sceneIndex
   * @return {Promise<Group>}
   */


		loadScene( sceneIndex ) {

			const json = this.json;
			const extensions = this.extensions;
			const sceneDef = this.json.scenes[ sceneIndex ];
			const parser = this; // THREE.Loader returns THREE.Group, not Scene.
			// See: https://github.com/mrdoob/three.js/issues/18342#issuecomment-578981172

			const scene = new THREE.Group();
			if ( sceneDef.name ) scene.name = parser.createUniqueName( sceneDef.name );
			assignExtrasToUserData( scene, sceneDef );
			if ( sceneDef.extensions ) addUnknownExtensionsToUserData( extensions, scene, sceneDef );
			const nodeIds = sceneDef.nodes || [];
			const pending = [];

			for ( let i = 0, il = nodeIds.length; i < il; i ++ ) {

				pending.push( buildNodeHierarchy( nodeIds[ i ], scene, json, parser ) );

			}

			return Promise.all( pending ).then( function () {

				// Removes dangling associations, associations that reference a node that
				// didn't make it into the scene.
				const reduceAssociations = node => {

					const reducedAssociations = new Map();

					for ( const [ key, value ] of parser.associations ) {

						if ( key instanceof THREE.Material || key instanceof THREE.Texture ) {

							reducedAssociations.set( key, value );

						}

					}

					node.traverse( node => {

						const mappings = parser.associations.get( node );

						if ( mappings != null ) {

							reducedAssociations.set( node, mappings );

						}

					} );
					return reducedAssociations;

				};

				parser.associations = reduceAssociations( scene );
				return scene;

			} );

		}

	}

	function buildNodeHierarchy( nodeId, parentObject, json, parser ) {

		const nodeDef = json.nodes[ nodeId ];
		return parser.getDependency( 'node', nodeId ).then( function ( node ) {

			if ( nodeDef.skin === undefined ) return node; // build skeleton here as well

			let skinEntry;
			return parser.getDependency( 'skin', nodeDef.skin ).then( function ( skin ) {

				skinEntry = skin;
				const pendingJoints = [];

				for ( let i = 0, il = skinEntry.joints.length; i < il; i ++ ) {

					pendingJoints.push( parser.getDependency( 'node', skinEntry.joints[ i ] ) );

				}

				return Promise.all( pendingJoints );

			} ).then( function ( jointNodes ) {

				node.traverse( function ( mesh ) {

					if ( ! mesh.isMesh ) return;
					const bones = [];
					const boneInverses = [];

					for ( let j = 0, jl = jointNodes.length; j < jl; j ++ ) {

						const jointNode = jointNodes[ j ];

						if ( jointNode ) {

							bones.push( jointNode );
							const mat = new THREE.Matrix4();

							if ( skinEntry.inverseBindMatrices !== undefined ) {

								mat.fromArray( skinEntry.inverseBindMatrices.array, j * 16 );

							}

							boneInverses.push( mat );

						} else {

							console.warn( 'THREE.GLTFLoader: Joint "%s" could not be found.', skinEntry.joints[ j ] );

						}

					}

					mesh.bind( new THREE.Skeleton( bones, boneInverses ), mesh.matrixWorld );

				} );
				return node;

			} );

		} ).then( function ( node ) {

			// build node hierachy
			parentObject.add( node );
			const pending = [];

			if ( nodeDef.children ) {

				const children = nodeDef.children;

				for ( let i = 0, il = children.length; i < il; i ++ ) {

					const child = children[ i ];
					pending.push( buildNodeHierarchy( child, node, json, parser ) );

				}

			}

			return Promise.all( pending );

		} );

	}
	/**
 * @param {BufferGeometry} geometry
 * @param {GLTF.Primitive} primitiveDef
 * @param {GLTFParser} parser
 */


	function computeBounds( geometry, primitiveDef, parser ) {

		const attributes = primitiveDef.attributes;
		const box = new THREE.Box3();

		if ( attributes.POSITION !== undefined ) {

			const accessor = parser.json.accessors[ attributes.POSITION ];
			const min = accessor.min;
			const max = accessor.max; // glTF requires 'min' and 'max', but VRM (which extends glTF) currently ignores that requirement.

			if ( min !== undefined && max !== undefined ) {

				box.set( new THREE.Vector3( min[ 0 ], min[ 1 ], min[ 2 ] ), new THREE.Vector3( max[ 0 ], max[ 1 ], max[ 2 ] ) );

				if ( accessor.normalized ) {

					const boxScale = getNormalizedComponentScale( WEBGL_COMPONENT_TYPES[ accessor.componentType ] );
					box.min.multiplyScalar( boxScale );
					box.max.multiplyScalar( boxScale );

				}

			} else {

				console.warn( 'THREE.GLTFLoader: Missing min/max properties for accessor POSITION.' );
				return;

			}

		} else {

			return;

		}

		const targets = primitiveDef.targets;

		if ( targets !== undefined ) {

			const maxDisplacement = new THREE.Vector3();
			const vector = new THREE.Vector3();

			for ( let i = 0, il = targets.length; i < il; i ++ ) {

				const target = targets[ i ];

				if ( target.POSITION !== undefined ) {

					const accessor = parser.json.accessors[ target.POSITION ];
					const min = accessor.min;
					const max = accessor.max; // glTF requires 'min' and 'max', but VRM (which extends glTF) currently ignores that requirement.

					if ( min !== undefined && max !== undefined ) {

						// we need to get max of absolute components because target weight is [-1,1]
						vector.setX( Math.max( Math.abs( min[ 0 ] ), Math.abs( max[ 0 ] ) ) );
						vector.setY( Math.max( Math.abs( min[ 1 ] ), Math.abs( max[ 1 ] ) ) );
						vector.setZ( Math.max( Math.abs( min[ 2 ] ), Math.abs( max[ 2 ] ) ) );

						if ( accessor.normalized ) {

							const boxScale = getNormalizedComponentScale( WEBGL_COMPONENT_TYPES[ accessor.componentType ] );
							vector.multiplyScalar( boxScale );

						} // Note: this assumes that the sum of all weights is at most 1. This isn't quite correct - it's more conservative
						// to assume that each target can have a max weight of 1. However, for some use cases - notably, when morph targets
						// are used to implement key-frame animations and as such only two are active at a time - this results in very large
						// boxes. So for now we make a box that's sometimes a touch too small but is hopefully mostly of reasonable size.


						maxDisplacement.max( vector );

					} else {

						console.warn( 'THREE.GLTFLoader: Missing min/max properties for accessor POSITION.' );

					}

				}

			} // As per comment above this box isn't conservative, but has a reasonable size for a very large number of morph targets.


			box.expandByVector( maxDisplacement );

		}

		geometry.boundingBox = box;
		const sphere = new THREE.Sphere();
		box.getCenter( sphere.center );
		sphere.radius = box.min.distanceTo( box.max ) / 2;
		geometry.boundingSphere = sphere;

	}
	/**
 * @param {BufferGeometry} geometry
 * @param {GLTF.Primitive} primitiveDef
 * @param {GLTFParser} parser
 * @return {Promise<BufferGeometry>}
 */


	function addPrimitiveAttributes( geometry, primitiveDef, parser ) {

		const attributes = primitiveDef.attributes;
		const pending = [];

		function assignAttributeAccessor( accessorIndex, attributeName ) {

			return parser.getDependency( 'accessor', accessorIndex ).then( function ( accessor ) {

				geometry.setAttribute( attributeName, accessor );

			} );

		}

		for ( const gltfAttributeName in attributes ) {

			const threeAttributeName = ATTRIBUTES[ gltfAttributeName ] || gltfAttributeName.toLowerCase(); // Skip attributes already provided by e.g. Draco extension.

			if ( threeAttributeName in geometry.attributes ) continue;
			pending.push( assignAttributeAccessor( attributes[ gltfAttributeName ], threeAttributeName ) );

		}

		if ( primitiveDef.indices !== undefined && ! geometry.index ) {

			const accessor = parser.getDependency( 'accessor', primitiveDef.indices ).then( function ( accessor ) {

				geometry.setIndex( accessor );

			} );
			pending.push( accessor );

		}

		assignExtrasToUserData( geometry, primitiveDef );
		computeBounds( geometry, primitiveDef, parser );
		return Promise.all( pending ).then( function () {

			return primitiveDef.targets !== undefined ? addMorphTargets( geometry, primitiveDef.targets, parser ) : geometry;

		} );

	}
	/**
 * @param {BufferGeometry} geometry
 * @param {Number} drawMode
 * @return {BufferGeometry}
 */


	function toTrianglesDrawMode( geometry, drawMode ) {

		let index = geometry.getIndex(); // generate index if not present

		if ( index === null ) {

			const indices = [];
			const position = geometry.getAttribute( 'position' );

			if ( position !== undefined ) {

				for ( let i = 0; i < position.count; i ++ ) {

					indices.push( i );

				}

				geometry.setIndex( indices );
				index = geometry.getIndex();

			} else {

				console.error( 'THREE.GLTFLoader.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.' );
				return geometry;

			}

		} //


		const numberOfTriangles = index.count - 2;
		const newIndices = [];

		if ( drawMode === THREE.TriangleFanDrawMode ) {

			// gl.TRIANGLE_FAN
			for ( let i = 1; i <= numberOfTriangles; i ++ ) {

				newIndices.push( index.getX( 0 ) );
				newIndices.push( index.getX( i ) );
				newIndices.push( index.getX( i + 1 ) );

			}

		} else {

			// gl.TRIANGLE_STRIP
			for ( let i = 0; i < numberOfTriangles; i ++ ) {

				if ( i % 2 === 0 ) {

					newIndices.push( index.getX( i ) );
					newIndices.push( index.getX( i + 1 ) );
					newIndices.push( index.getX( i + 2 ) );

				} else {

					newIndices.push( index.getX( i + 2 ) );
					newIndices.push( index.getX( i + 1 ) );
					newIndices.push( index.getX( i ) );

				}

			}

		}

		if ( newIndices.length / 3 !== numberOfTriangles ) {

			console.error( 'THREE.GLTFLoader.toTrianglesDrawMode(): Unable to generate correct amount of triangles.' );

		} // build final geometry


		const newGeometry = geometry.clone();
		newGeometry.setIndex( newIndices );
		return newGeometry;

	}

	THREE.GLTFLoader = GLTFLoader;

} )();


/* ===== textures.js ===== */

/* ============================================================
   textures.js — كل خامات اللعبة مرسومة على canvas (مفيش صور خارجية)
   الحجم صغير عن قصد (256) عشان تشتغل على جهاز ضعيف.
   ============================================================ */
(function(){
  const S = 256;
  function cv(w,h){const c=document.createElement('canvas');c.width=w||S;c.height=h||S;return c;}
  function tex(c,rx,ry){
    const t=new THREE.CanvasTexture(c);
    t.wrapS=t.wrapT=THREE.RepeatWrapping;
    t.repeat.set(rx||1,ry||1);
    t.anisotropy=1;
    t.needsUpdate=true;
    return t;
  }
  function rnd(a,b){return a+Math.random()*(b-a);}
  // بقع واتساخ
  function grime(ctx,w,h,n,color,alpha){
    for(let i=0;i<n;i++){
      const x=Math.random()*w,y=Math.random()*h,r=rnd(6,46);
      const g=ctx.createRadialGradient(x,y,0,x,y,r);
      g.addColorStop(0,'rgba('+color+','+(alpha*rnd(.4,1))+')');
      g.addColorStop(1,'rgba('+color+',0)');
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,6.3);ctx.fill();
    }
  }
  function noise(ctx,w,h,amount,alpha){
    const d=ctx.getImageData(0,0,w,h),p=d.data;
    for(let i=0;i<p.length;i+=4){
      const n=(Math.random()-.5)*amount;
      p[i]+=n;p[i+1]+=n;p[i+2]+=n;
      if(alpha!==undefined)p[i+3]=p[i+3];
    }
    ctx.putImageData(d,0,0);
  }

  const TEX = {};

  /* ---------- سجاد أحمر ---------- */
  TEX.carpet = function(){
    const c=cv(),x=c.getContext('2d');
    x.fillStyle='#5c1417';x.fillRect(0,0,S,S);
    // نقش معين
    x.strokeStyle='rgba(150,110,60,.28)';x.lineWidth=2;
    for(let i=0;i<4;i++)for(let j=0;j<4;j++){
      const cx=32+i*64, cy=32+j*64, r=22;
      x.beginPath();
      for(let k=0;k<4;k++){const a=Math.PI/2*k;x.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);}
      x.closePath();x.stroke();
      x.beginPath();x.arc(cx,cy,6,0,6.3);x.stroke();
    }
    grime(x,S,S,26,'0,0,0',.35);
    grime(x,S,S,10,'255,220,180',.06);
    noise(x,S,S,18);
    return tex(c,4,4);
  };

  /* ---------- ورق حائط (دمشقي) ---------- */
  TEX.wall = function(){
    const c=cv(),x=c.getContext('2d');
    const g=x.createLinearGradient(0,0,0,S);
    g.addColorStop(0,'#6b5236');g.addColorStop(.5,'#7a6042');g.addColorStop(1,'#5d472e');
    x.fillStyle=g;x.fillRect(0,0,S,S);
    // فروع
    x.strokeStyle='rgba(214,178,120,.16)';x.lineWidth=2;
    for(let i=0;i<6;i++){
      x.beginPath();
      const cx=rnd(20,S-20),cy=rnd(20,S-20);
      x.moveTo(cx,cy);
      x.bezierCurveTo(cx+rnd(-50,50),cy+rnd(-50,50),cx+rnd(-60,60),cy+rnd(-60,60),cx+rnd(-70,70),cy+rnd(-70,70));
      x.stroke();
    }
    for(let i=0;i<26;i++){
      x.fillStyle='rgba(222,190,138,'+rnd(.05,.13)+')';
      x.beginPath();x.ellipse(rnd(0,S),rnd(0,S),rnd(3,9),rnd(2,5),rnd(0,3),0,6.3);x.fill();
    }
    grime(x,S,S,16,'30,18,8',.3);
    noise(x,S,S,14);
    return tex(c,3,2);
  };

  /* ---------- سقف ---------- */
  TEX.ceiling = function(){
    const c=cv(),x=c.getContext('2d');
    x.fillStyle='#2a231c';x.fillRect(0,0,S,S);
    x.strokeStyle='rgba(0,0,0,.5)';x.lineWidth=3;
    for(let i=0;i<=S;i+=64){x.beginPath();x.moveTo(i,0);x.lineTo(i,S);x.stroke();
      x.beginPath();x.moveTo(0,i);x.lineTo(S,i);x.stroke();}
    grime(x,S,S,12,'0,0,0',.5);
    noise(x,S,S,10);
    return tex(c,4,4);
  };

  /* ---------- قماش أبيض (مفرش/كرسي) ---------- */
  TEX.cloth = function(){
    const c=cv(),x=c.getContext('2d');
    x.fillStyle='#e7e0d2';x.fillRect(0,0,S,S);
    // نسيج
    for(let i=0;i<S;i+=3){
      x.fillStyle='rgba(0,0,0,.035)';x.fillRect(i,0,1,S);
      x.fillStyle='rgba(255,255,255,.05)';x.fillRect(0,i,S,1);
    }
    grime(x,S,S,10,'120,100,70',.10);
    noise(x,S,S,8);
    return tex(c,2,2);
  };

  /* ---------- خشب ---------- */
  TEX.wood = function(){
    const c=cv(),x=c.getContext('2d');
    x.fillStyle='#3a2414';x.fillRect(0,0,S,S);
    for(let i=0;i<70;i++){
      x.strokeStyle='rgba('+(90+Math.random()*70|0)+','+(58+Math.random()*40|0)+',28,'+rnd(.06,.2)+')';
      x.lineWidth=rnd(.6,2.4);
      x.beginPath();
      const y=Math.random()*S;
      x.moveTo(0,y);
      for(let px=0;px<=S;px+=16)x.lineTo(px,y+Math.sin(px/22+y)*rnd(1,4));
      x.stroke();
    }
    grime(x,S,S,8,'0,0,0',.35);
    noise(x,S,S,10);
    return tex(c,2,2);
  };

  /* ---------- رخام الأرضية ---------- */
  TEX.marble = function(){
    const c=cv(),x=c.getContext('2d');
    x.fillStyle='#2e2a26';x.fillRect(0,0,S,S);
    for(let i=0;i<26;i++){
      x.strokeStyle='rgba(180,170,150,'+rnd(.03,.12)+')';
      x.lineWidth=rnd(.5,2.2);
      x.beginPath();
      let px=rnd(0,S),py=rnd(0,S);x.moveTo(px,py);
      for(let k=0;k<6;k++){px+=rnd(-60,60);py+=rnd(-60,60);x.lineTo(px,py);}
      x.stroke();
    }
    x.strokeStyle='rgba(0,0,0,.45)';x.lineWidth=2;
    x.strokeRect(0,0,S,S);
    noise(x,S,S,8);
    return tex(c,6,6);
  };

  /* ---------- ستارة (مخمل) ---------- */
  TEX.curtain = function(){
    const c=cv(),x=c.getContext('2d');
    x.fillStyle='#4a1216';x.fillRect(0,0,S,S);
    for(let i=0;i<S;i+=18){
      const g=x.createLinearGradient(i,0,i+18,0);
      g.addColorStop(0,'rgba(0,0,0,.45)');g.addColorStop(.5,'rgba(120,30,34,.55)');g.addColorStop(1,'rgba(0,0,0,.45)');
      x.fillStyle=g;x.fillRect(i,0,18,S);
    }
    noise(x,S,S,10);
    return tex(c,3,1);
  };

  /* ---------- ستانلس (مطبخ) ---------- */
  TEX.metal = function(){
    const c=cv(),x=c.getContext('2d');
    const g=x.createLinearGradient(0,0,S,0);
    g.addColorStop(0,'#5a5f63');g.addColorStop(.4,'#8d9499');g.addColorStop(.55,'#a8afb4');g.addColorStop(1,'#5c6165');
    x.fillStyle=g;x.fillRect(0,0,S,S);
    for(let i=0;i<120;i++){
      x.strokeStyle='rgba(255,255,255,'+rnd(.02,.08)+')';x.lineWidth=1;
      const y=Math.random()*S;x.beginPath();x.moveTo(0,y);x.lineTo(S,y);x.stroke();
    }
    grime(x,S,S,10,'20,20,20',.25);
    noise(x,S,S,8);
    return tex(c,2,2);
  };

  /* ---------- بلاط مطبخ ---------- */
  TEX.tile = function(){
    const c=cv(),x=c.getContext('2d');
    x.fillStyle='#7f8079';x.fillRect(0,0,S,S);
    for(let i=0;i<S;i+=32)for(let j=0;j<S;j+=32){
      x.fillStyle='rgba(255,255,255,'+rnd(.02,.09)+')';x.fillRect(i+1,j+1,30,30);
      x.strokeStyle='rgba(0,0,0,.35)';x.strokeRect(i,j,32,32);
    }
    grime(x,S,S,18,'40,40,30',.2);
    noise(x,S,S,10);
    return tex(c,4,4);
  };

  /* ---------- جبس / حيطة ظهر ---------- */
  TEX.plaster = function(){
    const c=cv(),x=c.getContext('2d');
    x.fillStyle='#3a342c';x.fillRect(0,0,S,S);
    grime(x,S,S,30,'0,0,0',.3);
    grime(x,S,S,16,'160,150,130',.06);
    noise(x,S,S,16);
    return tex(c,2,2);
  };

  /* ---------- مرايا ---------- */
  TEX.mirror = function(){
    const c=cv(),x=c.getContext('2d');
    const g=x.createLinearGradient(0,0,S,S);
    g.addColorStop(0,'#1b2226');g.addColorStop(.45,'#2c363b');g.addColorStop(.6,'#202a2e');g.addColorStop(1,'#141a1d');
    x.fillStyle=g;x.fillRect(0,0,S,S);
    for(let i=0;i<8;i++){
      x.fillStyle='rgba(255,255,255,'+rnd(.01,.05)+')';
      x.fillRect(rnd(0,S),0,rnd(2,14),S);
    }
    return tex(c,1,1);
  };

  /* ---------- كارت إعلان ---------- */
  TEX.poster = function(kind){
    const c=cv(256,384),x=c.getContext('2d');
    const palettes=[
      ['#7a2c1e','#f0dcc0','#2a1208'],
      ['#1c3a4a','#dfe9ee','#0c1a20'],
      ['#3c2a4a','#eadff0','#170f1f'],
      ['#5a4a12','#f6ecc8','#241d05']
    ];
    const p=palettes[kind%palettes.length];
    x.fillStyle=p[0];x.fillRect(0,0,256,384);
    x.fillStyle=p[1];
    // شكل زخرفي
    x.beginPath();x.arc(128,120,66,0,6.3);x.fill();
    x.fillStyle=p[2];
    x.beginPath();x.arc(128,120,50,0,6.3);x.fill();
    x.fillStyle=p[1];x.font='bold 30px Cairo, sans-serif';x.textAlign='center';
    const lines=[['فرح','السنة'],['قاعة','الأمل'],['عرض','خاص'],['مبروك','للعروسين']][kind%4];
    x.fillText(lines[0],128,250);
    x.fillText(lines[1],128,292);
    x.font='16px Cairo, sans-serif';
    x.fillText('كل التوفيق من الله',128,340);
    grime(x,256,384,14,'0,0,0',.25);
    noise(x,256,384,10);
    return tex(c,1,1);
  };

  /* ---------- لافتة نصية ----------
     النص العربي بيترسم من SVG عشان الحروف تتوصل صح (canvas fillText
     بيفصل الحروف في بعض المتصفحات). */
  TEX.sign = function(text,opt){
    opt=opt||{};
    const w=512,h=opt.h||128;
    const c=cv(w,h),x=c.getContext('2d');
    x.fillStyle=opt.bg||'#120d08';x.fillRect(0,0,w,h);
    if(opt.border!==false){
      x.strokeStyle=opt.border||'#c79a54';x.lineWidth=4;x.strokeRect(6,6,w-12,h-12);
    }
    const t=tex(c,1,1);
    const size=opt.size||56;
    const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'">'+
      '<text x="'+(w/2)+'" y="'+(h/2+size*0.36)+'" font-family="Cairo,Arial,sans-serif" '+
      'font-size="'+size+'" font-weight="bold" fill="'+(opt.fg||'#f0d9ae')+'" '+
      'text-anchor="middle" direction="rtl" unicode-bidi="bidi-override" xml:lang="ar">'+text+'</text></svg>';
    const img=new Image();
    img.onload=function(){ x.drawImage(img,0,0); t.needsUpdate=true; };
    img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
    return t;
  };

  /* ---------- رقم طرابيزة ---------- */
  TEX.tableNumber = function(n){
    const c=cv(128,128),x=c.getContext('2d');
    x.fillStyle='#f2e6cf';x.fillRect(0,0,128,128);
    x.strokeStyle='#8a6a3a';x.lineWidth=3;x.strokeRect(4,4,120,120);
    x.fillStyle='#3a2a14';x.font='bold 62px Cairo, sans-serif';x.textAlign='center';x.textBaseline='middle';
    x.fillText(String(n),64,68);
    return tex(c,1,1);
  };

  /* ---------- ساعة واقفة على ٣:١٧ ---------- */
  TEX.clock = function(){
    const c=cv(256,256),x=c.getContext('2d');
    x.fillStyle='#efe6d2';x.beginPath();x.arc(128,128,124,0,6.3);x.fill();
    x.strokeStyle='#2a1e12';x.lineWidth=6;x.beginPath();x.arc(128,128,124,0,6.3);x.stroke();
    x.fillStyle='#2a1e12';
    for(let i=0;i<12;i++){
      const a=i/12*Math.PI*2;
      x.save();x.translate(128+Math.cos(a)*104,128+Math.sin(a)*104);
      x.fillRect(-4,-9,8,18);x.restore();
    }
    // عقارب ٣:١٧
    x.strokeStyle='#1a1208';x.lineWidth=9;x.lineCap='round';
    x.beginPath();x.moveTo(128,128);
    x.lineTo(128+Math.cos(Math.PI/2-Math.PI/3)*58,128+Math.sin(Math.PI/2-Math.PI/3)*58);x.stroke();
    x.lineWidth=6;
    x.beginPath();x.moveTo(128,128);
    x.lineTo(128+Math.cos(Math.PI/2-Math.PI*2*(17/60))*86,128+Math.sin(Math.PI/2-Math.PI*2*(17/60))*86);x.stroke();
    x.fillStyle='#1a1208';x.beginPath();x.arc(128,128,7,0,6.3);x.fill();
    grime(x,256,256,6,'60,40,20',.12);
    return tex(c,1,1);
  };

  /* ---------- كاسيت ---------- */
  TEX.tape = function(){
    const c=cv(128,80),x=c.getContext('2d');
    x.fillStyle='#16130f';x.fillRect(0,0,128,80);
    x.fillStyle='#3a3229';x.fillRect(8,8,112,44);
    x.fillStyle='#e8dcc4';x.fillRect(14,14,100,32);
    x.fillStyle='#1a1612';x.font='bold 13px Cairo, sans-serif';x.textAlign='center';
    x.fillText('الأمل',64,34);
    x.fillStyle='#0a0806';
    x.beginPath();x.arc(44,66,9,0,6.3);x.fill();
    x.beginPath();x.arc(84,66,9,0,6.3);x.fill();
    return tex(c,1,1);
  };

  window.TEX = TEX;
})();


/* ===== dialog.js ===== */

/* ============================================================
   dialog.js — سكريبت الأصوات و الترجمة
   كل مقطع ليه ملف في audio/vo/<id>.mp3 (لو الملف مش موجود، الترجمة بتظهر و خلاص)
   {name} بتتبدل باسم اللاعب.
   ============================================================ */
window.DIALOG = {
  /* ---------- المدير ---------- */
  mgr_welcome : {who:'المدير', text:'أهلاً بيك. أنا مدير القاعة. أول يوم ليك، صح؟'},
  mgr_name_q  : {who:'المدير', text:'اسمك إيه؟'},
  mgr_name_ok : {who:'المدير', text:'تمام. اسمك بقى في الدفتر. الشغل بسيط: لمّ الصواني، وزّع على الطرابيز، و ابعد عن الكوشة.'},
  mgr_task1   : {who:'المدير', text:'خد صينية من المطبخ، و ابدأ بالطرابيزة اللي على اليمين.'},
  mgr_serve   : {who:'المدير', text:'كويس. كمّل. القاعة كبيرة، و مفيش حاجة اسمها خلصت.'},
  mgr_warn    : {who:'المدير', text:'لو العروسة مدّتلك طبق، متاخدهوش. اعتذر و كمّل شغلك. مفهوم؟'},
  mgr_task2   : {who:'المدير', text:'الضيوف عايزين يشربوا. لِف على القاعة كلها.'},
  mgr_ch2     : {who:'المدير', text:'الضيوف بيسألوا عنك. قول إنك ويتر و خلاص.'},
  mgr_ch2b    : {who:'المدير', text:'متقلقش. اللي بيحصل ده بيحصل كل مرة.'},
  mgr_ch3     : {who:'المدير', text:'الحفلة لسه مكملتش. كمّل شغل.'},
  mgr_final   : {who:'المدير', text:'قطعت الموسيقى؟ يبقى لازم تطلع. بس خد طبق فاضي و حُطّه قدامها الأول. و يا ما تبصّش ورا.'},
  mgr_end     : {who:'المدير', text:'برافو. أنت أول واحد بيمشي.'},

  /* ---------- العروسة ---------- */
  bride_offer1: {who:'العروسة', text:'خد.'},
  bride_offer2: {who:'العروسة', text:'خد الطبق.'},
  bride_offer3: {who:'العروسة', text:'خد. أنا مش هطلب تاني.'},
  bride_final : {who:'العروسة', text:'خد الطبق. ده آخر واحد.'},
  bride_take  : {who:'العروسة', text:'أهلاً بيك في الفرح.'},
  bride_accept: {who:'العروسة', text:'…'},
  bride_end   : {who:'العروسة', text:'أنا كنت زيك.'},

  /* ---------- إعلان القاعة ---------- */
  pa_name     : {who:'إعلان القاعة', text:'الاسم المسجل: {name}. الحفلة لسه مكملتش.', vo:false},
  pa_1        : {who:'إعلان القاعة', text:'حفلة زفاف. قاعة الأمل. الحفلة لسه مكملتش.'},
  pa_2        : {who:'إعلان القاعة', text:'الأغنية هتعيد من الأول.'},
  pa_3        : {who:'إعلان القاعة', text:'عدد الضيوف: واحد و عشرين.'},
  pa_end      : {who:'إعلان القاعة', text:'الحفلة خلصت. الضيوف: واحد و عشرين.'},

  /* ---------- الشرايط ---------- */
  tape1: {who:'شريط ١', text:'تسجيل واحد. أول يوم ليا هنا. المدير قال لي لمّ الصواني و متتكلمش. العروسة مدّتلي طبق، و أنا خدته. بعدها الأغنية رجعت من الأول.'},
  tape2: {who:'شريط ٢', text:'تسجيل تلاتة. أنا ماخدتش الطبق المرة دي. القاعة ضلمت شوية، و الأغنية بقت أبطأ. بس أنا لسه هنا. لسه هنا.'},
  tape3: {who:'شريط ٣', text:'تسجيل ستة. العروسة كانت ويتر زينا. أول يوم ليها، خدت الطبق. اللي بيدخل مابيخرجش، إلا لو رجّع طبق فاضي و مشي و هو مش بيبصّ ورا.'},
  tape4: {who:'شريط ٤', text:'تسجيل سبعة. أنا اللي هقفل الكاسيت. لو سمعت الأغنية و هي بتبطأ، يبقى أنت جاي مكاني. متردّش تاخد. و متبصّش ورا.'},

  /* ---------- همس الضيوف ---------- */
  g1: {who:'ضيف', text:'انت جديد؟'},
  g2: {who:'ضيف', text:'هو مين ده؟'},
  g3: {who:'ضيف', text:'العريس فين؟'},
  g4: {who:'ضيف', text:'الحفلة مكملتش ليه؟'},
  g5: {who:'ضيف', text:'محدش بيقوم من هنا.'},

  /* ---------- الراوي ---------- */
  end_good     : {who:'', text:'خرجت. الشمس لسه ما طلعتش. الحفلة لسه شغالة جواك.'},
  end_bad_look : {who:'', text:'بصّيت ورا. القاعة كانت مستنياك تبص.'},
  end_bad_take : {who:'', text:'خدت الطبق. القعدة بقت مكانك.'}
};


/* ===== audio.js ===== */

/* ============================================================
   audio.js — محرك الصوت
   - مؤثرات حقيقية من ملفات mp3 (Mixkit) بتتحمّل مرة واحدة
   - أغنية الفرح: لحن شرقي مركّب بالكود (مقام حجاز) بيتشوّه مع الوقت
   - الأصوات: ملفات audio/vo/*.mp3 + ترجمة
   ============================================================ */
window.A = (function(){
  let ctx=null, master=null, busSfx=null, busVoice=null, busMusic=null, musicFilter=null;
  let buffers={}, pending={}, volume=0.8, started=false;
  const listeners={subtitle:null, voiceend:null};

  function init(){
    if(ctx) return;
    const AC=window.AudioContext||window.webkitAudioContext;
    if(!AC) return;
    ctx=new AC();
    master=ctx.createGain(); master.gain.value=volume; master.connect(ctx.destination);
    busSfx=ctx.createGain(); busSfx.gain.value=0.9; busSfx.connect(master);
    busVoice=ctx.createGain(); busVoice.gain.value=1.0; busVoice.connect(master);
    busMusic=ctx.createGain(); busMusic.gain.value=0.55;
    musicFilter=ctx.createBiquadFilter(); musicFilter.type='lowpass'; musicFilter.frequency.value=8000;
    busMusic.connect(musicFilter); musicFilter.connect(master);
    started=true;
    loadAll();
  }
  function resume(){ if(ctx && ctx.state==='suspended') ctx.resume(); }

  /* ---------- تحميل السبرايت ---------- */
  let sfxBuf=null, voBuf=null;
  function loadSprite(url){
    return fetch(url).then(r=>{
      if(!r.ok) throw new Error('404 '+url);
      return r.arrayBuffer();
    }).then(ab=>new Promise((res,rej)=>{
      ctx.decodeAudioData(ab, res, rej);
    })).catch(function(){ return null; });
  }
  function loadAll(){
    loadSprite('sfx.mp3').then(function(b){ sfxBuf=b; });
    loadSprite('vo.mp3').then(function(b){ voBuf=b; });
  }

  /* ---------- مؤثرات (من السبرايت) ---------- */
  function seg(name,man){ return (man||window.SFX_MAN)[name]; }
  function sfx(name,opt){
    opt=opt||{};
    if(!ctx||!sfxBuf) return;
    const sg=seg(name); if(!sg) return;
    const s=ctx.createBufferSource(); s.buffer=sfxBuf;
    s.playbackRate.value=opt.rate||1;
    const g=ctx.createGain(); g.gain.value=(opt.vol===undefined?1:opt.vol);
    s.connect(g); g.connect(busSfx);
    const t=ctx.currentTime+(opt.delay||0);
    s.start(t, sg[0], sg[1]);
  }

  /* ---------- خلفية متكررة ---------- */
  const loops={};
  function loop(name,vol,fade){
    if(!ctx||!sfxBuf) return null;
    const sg=seg(name); if(!sg) return null;
    if(loops[name]){ loops[name].gain.gain.linearRampToValueAtTime(vol, ctx.currentTime+(fade||1)); return loops[name]; }
    const h={gain:ctx.createGain(),src:null,vol:vol};
    h.gain.gain.value=0; h.gain.connect(busSfx);
    loops[name]=h;
    const s=ctx.createBufferSource(); s.buffer=sfxBuf;
    s.loop=true; s.loopStart=sg[0]; s.loopEnd=sg[0]+sg[1];
    s.connect(h.gain); s.start(ctx.currentTime, sg[0], sg[1]);
    h.src=s;
    h.gain.gain.linearRampToValueAtTime(vol, ctx.currentTime+(fade||2));
    return h;
  }
  function stopLoop(name,fade){
    const h=loops[name]; if(!h) return;
    delete loops[name];
    const t=ctx.currentTime+(fade||1.5);
    h.gain.gain.cancelScheduledValues(ctx.currentTime);
    h.gain.gain.linearRampToValueAtTime(0.0001,t);
    setTimeout(function(){ try{ h.src&&h.src.stop(); }catch(e){} },((fade||1.5)+0.3)*1000);
  }
  function setLoop(name,vol,fade){
    const h=loops[name]; if(!h) return;
    h.gain.gain.linearRampToValueAtTime(vol, ctx.currentTime+(fade||1));
  }

  /* ============================================================
     الموسيقى — لحن فرح شرقي بسيط (مقام حجاز) بيعيد نفسه
     ============================================================ */
  const Music = (function(){
    let playing=false, timer=null, nextTime=0, step=0, mood=0, tempo=98, baseTempo=98;
    const STEPS=16;                     // 16 خطوة في الدورة (٤ بارات × ٤)
    const HIJAZ=[0,1,4,5,7,8,11,12];    // مقام حجاز على ري
    const ROOT=146.83;                  // D3
    // لحن: أرقام = درجة في المقام، -1 = سكوت
    const MELODY=[0,2,3,2, 4,3,2,1, 0,2,3,4, 3,2,1,-1,
                  4,5,4,3, 2,3,4,5, 4,3,2,1, 0,-1,1,-1];
    const BASS  =[0,0,0,0, 0,0,0,0, 5,5,5,5, 4,4,4,4];
    function freq(semi){ return ROOT*Math.pow(2,semi/12); }
    function pluck(t,f,dur,gain,type){
      if(!ctx) return;
      const o1=ctx.createOscillator(), o2=ctx.createOscillator(), g=ctx.createGain(), f1=ctx.createBiquadFilter();
      o1.type=type||'sawtooth'; o2.type='triangle';
      o1.frequency.value=f; o2.frequency.value=f*1.005;
      if(mood>0.35){ o1.detune.value=(Math.random()-.5)*60*mood; o2.detune.value=(Math.random()-.5)*60*mood; }
      f1.type='lowpass'; f1.frequency.value=2600-1800*mood; f1.Q.value=1.2;
      g.gain.setValueAtTime(0,t);
      g.gain.linearRampToValueAtTime(gain,t+0.008);
      g.gain.exponentialRampToValueAtTime(0.0008,t+dur);
      o1.connect(f1);o2.connect(f1);f1.connect(g);g.connect(busMusic);
      o1.start(t);o2.start(t);o1.stop(t+dur+0.05);o2.stop(t+dur+0.05);
    }
    function dum(t,gain){
      if(!ctx) return;
      const o=ctx.createOscillator(), g=ctx.createGain();
      o.type='sine'; o.frequency.setValueAtTime(110,t); o.frequency.exponentialRampToValueAtTime(48,t+0.16);
      g.gain.setValueAtTime(gain,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.26);
      o.connect(g);g.connect(busMusic);o.start(t);o.stop(t+0.3);
    }
    function tak(t,gain){
      if(!ctx) return;
      const len=Math.floor(ctx.sampleRate*0.05), b=ctx.createBuffer(1,len,ctx.sampleRate), d=b.getChannelData(0);
      for(let i=0;i<len;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3);
      const s=ctx.createBufferSource(); s.buffer=b;
      const f=ctx.createBiquadFilter(); f.type='bandpass'; f.frequency.value=2400; f.Q.value=1.4;
      const g=ctx.createGain(); g.gain.value=gain;
      s.connect(f);f.connect(g);g.connect(busMusic);s.start(t);
    }
    function clap(t,gain){
      if(!ctx) return;
      const len=Math.floor(ctx.sampleRate*0.09), b=ctx.createBuffer(1,len,ctx.sampleRate), d=b.getChannelData(0);
      for(let i=0;i<len;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/len,4);
      const s=ctx.createBufferSource(); s.buffer=b;
      const f=ctx.createBiquadFilter(); f.type='bandpass'; f.frequency.value=1500; f.Q.value=0.8;
      const g=ctx.createGain(); g.gain.value=gain;
      s.connect(f);f.connect(g);g.connect(busMusic);s.start(t);
    }
    function schedule(){
      if(!ctx||!playing) return;
      const spb=60/tempo/4;                 // مدة الخطوة (16th)
      while(nextTime < ctx.currentTime+0.25){
        const s=step%STEPS, t=nextTime;
        // لحن
        const mi=MELODY[(step)%MELODY.length];
        if(mi>=0) pluck(t, freq(HIJAZ[mi]+12), 0.5, 0.10, 'sawtooth');
        // باص
        if(s%8===0) pluck(t, freq(BASS[s%16])/2, 1.4, 0.14, 'triangle');
        // إيقاع
        if(s%8===0) dum(t,0.42);
        if(s===6||s===14) dum(t,0.22);
        if(s%4===2) tak(t,0.16);
        if(s===4||s===12) clap(t,0.10);
        nextTime += spb;
        step++;
      }
    }
    return {
      start(){ if(!ctx||playing) return; playing=true; nextTime=ctx.currentTime+0.1; step=0;
        busMusic.gain.cancelScheduledValues(ctx.currentTime);
        busMusic.gain.setValueAtTime(0.0001,ctx.currentTime);
        busMusic.gain.linearRampToValueAtTime(0.5,ctx.currentTime+3);
        timer=setInterval(schedule,60); },
      setMood(v){ mood=Math.max(0,Math.min(1,v));
        tempo=baseTempo*(1-0.48*mood);
        if(musicFilter) musicFilter.frequency.setTargetAtTime(7000-6300*mood, ctx.currentTime, 0.6);
        if(busMusic) busMusic.gain.setTargetAtTime(0.5-0.12*mood, ctx.currentTime, 0.6);
      },
      stop(fade){ playing=false; if(timer){clearInterval(timer);timer=null;}
        if(busMusic){ busMusic.gain.cancelScheduledValues(ctx.currentTime);
          busMusic.gain.setTargetAtTime(0.0001, ctx.currentTime, (fade||2)/4); } },
      isPlaying(){ return playing; }
    };
  })();

  /* ============================================================
     الأصوات
     ============================================================ */
  let voiceSrc=null, voiceTimer=null;
  function say(id,onEnd){
    const line=window.DIALOG[id];
    if(!line) return;
    if(listeners.subtitle) listeners.subtitle(id,line);
    const fallbackMs=Math.max(1800, line.text.length*95);
    const finish=function(){ if(voiceTimer){clearTimeout(voiceTimer);voiceTimer=null;} if(onEnd) onEnd(); };
    if(voiceSrc){ try{voiceSrc.stop();}catch(e){} voiceSrc=null; }
    const sg=(window.VO_MAN||{})[id];
    if(line.vo===false||!voBuf||!sg){ voiceTimer=setTimeout(finish,fallbackMs); return; }
    const s=ctx.createBufferSource(); s.buffer=voBuf;
    s.connect(busVoice);
    s.onended=function(){ if(voiceSrc===s){ voiceSrc=null; finish(); } };
    s.start(0, sg[0], sg[1]);
    voiceSrc=s;
  }
  function stopVoice(){ if(voiceSrc){ try{voiceSrc.stop();}catch(e){} voiceSrc=null; } if(voiceTimer){clearTimeout(voiceTimer);voiceTimer=null;} }

  return {
    init,resume,sfx,loop,stopLoop,setLoop,say,stopVoice,
    music:Music,
    onSubtitle(fn){listeners.subtitle=fn;},
    setVolume(v){ volume=v; if(master) master.gain.value=v; },
    get ready(){ return started; },
    isSpeaking:function(){ return !!voiceSrc; },
    ctx(){ return ctx; }
  };
})();


/* ===== world.js ===== */

/* ============================================================
   world.js — بناء «قاعة الأمل»
   التقسيمة (بالمتر):
     القاعة       x[-13,13]  z[-9,9]
     المطبخ       x[-21,-13] z[-9.2,6]
     الممر الخلفي x[-21,19]  z[-12,-9.2]
     غرفة التجهيز x[13,19]   z[-9.2,-2]
     غرفة الصوت   x[13,19]   z[2,8]
     الكوشة       x[-6.5,6.5] z[-9,-6]  (ارتفاع 0.45)
   ============================================================ */
window.World = (function(){
  const W = {};
  W.models = {};
  W.preload = function(cb){
    if(!THREE.GLTFLoader){ cb(); return; }
    const loader=new THREE.GLTFLoader();
    const list=[['chandelier','Chandelier_01.gltf'],['chair','dining_chair_02.gltf']];
    let left=list.length;
    const done=function(){ if(--left<=0) cb(); };
    list.forEach(function(it){
      loader.load(it[1],function(g){
        const root=g.scene;
        root.traverse(function(o){
          if(o.isMesh){
            const m=o.material;
            const map=m&&m.map?m.map:null;
            if(map){ map.encoding=THREE.sRGBEncoding; map.anisotropy=1; }
            o.material=new THREE.MeshLambertMaterial({map:map,color:0xffffff,emissive:0x4a4136});
            o.frustumCulled=true;
          }
        });
        W.models[it[0]]=root;
        done();
      },undefined,function(e){ console.warn('model fail',it[0],e); done(); });
    });
    setTimeout(function(){ if(left>0){ left=0; cb(); } },12000);
  };
  const M = {};               // مواد مشتركة
  const colliders = [];       // {type:'box',min:{x,z},max:{x,z}} أو {type:'circle',x,z,r}
  const tables = [], chairs = [], interactables = [];
  let scene=null, bride=null, guestsMesh=null, chandeliers=[], lights=[], exitDoor=null;
  let glassWin=null;

  function matUV(base,w,h,scale){
    const m=base.clone();
    if(base.map){ m.map=base.map.clone(); m.map.needsUpdate=true;
      const sc=scale||2.4;
      m.map.repeat.set(Math.max(1,w/sc),Math.max(1,h/sc)); }
    return m;
  }
  function box(w,h,d,mat,x,y,z,ry){
    const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);
    m.position.set(x,y,z); if(ry) m.rotation.y=ry;
    scene.add(m); return m;
  }
  function plane(w,h,mat,x,y,z,rx,ry){
    const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);
    m.position.set(x,y,z);
    if(rx) m.rotation.x=rx; if(ry) m.rotation.y=ry;
    scene.add(m); return m;
  }
  function wallCollider(x1,z1,x2,z2){
    colliders.push({type:'box',min:{x:Math.min(x1,x2),z:Math.min(z1,z2)},max:{x:Math.max(x1,x2),z:Math.max(z1,z2)}});
  }
  // حيطة بسماكة مع فتحة اختيارية (بوابة)
  function wall(axis,fixed,from,to,h,mat,thick,gaps){
    gaps=gaps||[];
    const parts=[]; let cursor=from;
    gaps.sort((a,b)=>a[0]-b[0]);
    for(const g of gaps){
      if(g[0]>cursor) parts.push([cursor,g[0]]);
      cursor=g[1];
    }
    if(cursor<to) parts.push([cursor,to]);
    for(const p of parts){
      const len=p[1]-p[0]; if(len<=0.001) continue;
      const mid=(p[0]+p[1])/2;
      if(axis==='x'){ // حيطة موازية لمحور x عند z=fixed
        box(len,h,thick,matUV(mat,len,h,2.6),mid,h/2,fixed);
        wallCollider(p[0],fixed-thick/2,p[1],fixed+thick/2);
      } else {
        box(thick,h,len,matUV(mat,len,h,2.6),fixed,h/2,mid);
        wallCollider(fixed-thick/2,p[0],fixed+thick/2,p[1]);
      }
    }
  }

  /* ============================================================ */
  W.build = function(sc,quality){
    scene=sc;
    const q = quality||'mid';

    /* ---------- مواد ---------- */
    const tCarpet=TEX.carpet(), tWall=TEX.wall(), tCeil=TEX.ceiling(),
          tCloth=TEX.cloth(), tWood=TEX.wood(), tMarble=TEX.marble(),
          tCurtain=TEX.curtain(), tMetal=TEX.metal(), tTile=TEX.tile(),
          tPlaster=TEX.plaster(), tMirror=TEX.mirror(), tTape=TEX.tape();

    M.carpet = new THREE.MeshLambertMaterial({map:tCarpet});
    M.wall   = new THREE.MeshLambertMaterial({map:tWall});
    M.ceil   = new THREE.MeshLambertMaterial({map:tCeil});
    M.cloth  = new THREE.MeshLambertMaterial({map:tCloth,color:0xd9d2c4});
    M.wood   = new THREE.MeshLambertMaterial({map:tWood});
    M.marble = new THREE.MeshLambertMaterial({map:tMarble});
    M.curtain= new THREE.MeshLambertMaterial({map:tCurtain});
    M.metal  = new THREE.MeshLambertMaterial({map:tMetal});
    M.tile   = new THREE.MeshLambertMaterial({map:tTile});
    M.plaster= new THREE.MeshLambertMaterial({map:tPlaster});
    M.mirror = new THREE.MeshLambertMaterial({map:tMirror});
    M.gold   = new THREE.MeshLambertMaterial({color:0xb08a4a,emissive:0x2a1c08});
    M.goldLit= new THREE.MeshLambertMaterial({color:0xd8b06a,emissive:0x3a2a10});
    M.white  = new THREE.MeshLambertMaterial({color:0xe8e2d6});
    M.dark   = new THREE.MeshLambertMaterial({color:0x1a1512});
    M.skin   = new THREE.MeshLambertMaterial({color:0x8d6a52});
    M.dress  = new THREE.MeshLambertMaterial({color:0x9e9587,emissive:0x080706});
    M.bulb   = new THREE.MeshBasicMaterial({color:0xffd9a0});
    M.bulbDim= new THREE.MeshBasicMaterial({color:0x6b4a28});
    M.sash   = new THREE.MeshLambertMaterial({color:0x8a1f22});

    /* ---------- أرضية و سقف القاعة ---------- */
    plane(26,18,matUV(M.carpet,26,18),0,0,0,-Math.PI/2);
    plane(26,18,matUV(M.ceil,26,18),0,5.2,0,Math.PI/2);
    // حواف رخام
    plane(26,2.2,matUV(M.marble,26,2.2),0,0.005,7.9,-Math.PI/2);

    /* ---------- حيطان القاعة ---------- */
    // جنوب (المدخل) — بابين في النص
    wall('x',9,-13,13,5.2,M.wall,0.3,[[-1.3,1.3]]);
    // شمال (ورا الكوشة) — مقفول
    wall('x',-9,-13,13,5.2,M.wall,0.3,[]);
    // غرب — باب المطبخ + باب الخلفي
    wall('z',-13,-9,9,5.2,M.wall,0.3,[[3.6,5.4]]);
    // شرق — باب غرفة التجهيز + باب غرفة الصوت
    wall('z',13,-9,9,5.2,M.wall,0.3,[[-6,-4.2],[4.2,6.0]]);

    // حواف جبس علوية
    box(26,0.35,0.25,M.gold,0,4.9,8.85);
    box(26,0.35,0.25,M.gold,0,4.9,-8.85);
    box(0.25,0.35,18,M.gold,-12.85,4.9,0);
    box(0.25,0.35,18,M.gold,12.85,4.9,0);

    /* ---------- الكوشة ---------- */
    box(13,0.45,3.0,M.wood,0,0.225,-7.5);
    wallCollider(-6.5,-9,-6.5,-6.0);   // حافة الكوشة الغربية
    wallCollider(6.5,-9,6.5,-6.0);
    // سجادة حمرا على الكوشة
    plane(11.5,2.6,M.carpet,0,0.455,-7.5,-Math.PI/2);
    // درجتين سلم قدام الكوشة
    box(3.4,0.15,0.55,M.wood,0,0.075,-5.75);
    box(2.6,0.15,0.55,M.wood,0,0.225,-5.35);
    // خلفية غامقة ورا العروسة
    const dark=new THREE.Mesh(new THREE.PlaneGeometry(4.2,3.6),
      new THREE.MeshLambertMaterial({color:0x140f0c,emissive:0x000000}));
    dark.position.set(0,1.9,-8.70); scene.add(dark);
    // ستارة خلفية
    const back=new THREE.Mesh(new THREE.PlaneGeometry(13,5.2),M.curtain);
    back.position.set(0,2.6,-8.82); scene.add(back);
    // ستائر جانب
    plane(2.2,5.2,matUV(M.curtain,2.2,5.2),-5.4,2.6,-8.4);
    plane(2.2,5.2,matUV(M.curtain,2.2,5.2),5.4,2.6,-8.4);
    // قوس ورد
    for(let i=0;i<26;i++){
      const a=Math.PI*(i/25);
      const x=Math.cos(a)*3.4, y=1.2+Math.sin(a)*2.6;
      const m=new THREE.Mesh(new THREE.SphereGeometry(0.135,6,5),
        new THREE.MeshLambertMaterial({color:i%3===0?0xd9b7c4:0xe8d9c0,emissive:0x1a1210}));
      m.position.set(x,y,-8.2); scene.add(m);
    }
    // إضاءة الكوشة من الجناب (مش من فوق)
    const stL=new THREE.PointLight(0xdce8ee,0.75,10,2); stL.position.set(-5.2,1.6,-7.2); scene.add(stL); lights.push(stL);
    const stR=new THREE.PointLight(0xdce8ee,0.75,10,2); stR.position.set(5.2,1.6,-7.2); scene.add(stR); lights.push(stR);
    const stC=new THREE.PointLight(0xdce8ee,0.30,6,2); stC.position.set(0,0.6,-6.6); scene.add(stC); lights.push(stC);
    // لافتة
    const signT=TEX.sign('قاعة الأمل',{size:64});
    const sign=new THREE.Mesh(new THREE.PlaneGeometry(4.6,1.15),new THREE.MeshBasicMaterial({map:signT}));
    sign.position.set(0,3.9,-8.78); scene.add(sign);
    const sign2=new THREE.Mesh(new THREE.PlaneGeometry(2.4,0.6),
      new THREE.MeshBasicMaterial({map:TEX.sign('مبروك',{size:70})}));
    sign2.position.set(0,3.0,-8.78); scene.add(sign2);

    /* ---------- طرابيزة العروسة (رأس القاعة) ---------- */
    const headTable=makeTable(0,-7.15,1.0,M.cloth,false);
    headTable.head=true;
    // العروسة
    bride=makeBride(0,-8.25);
    // كراسي راس القاعة (مجسم حقيقي لو موجود)
    if(W.models.chair){
      [[-1.35,-7.15,0],[1.35,-7.15,0]].forEach(function(c){
        const ch=W.models.chair.clone(true);
        const bb=new THREE.Box3().setFromObject(ch);
        const hh=bb.max.y-bb.min.y;
        ch.scale.setScalar(0.95/(hh||1));
        const b2=new THREE.Box3().setFromObject(ch);
        ch.position.set(c[0]-((b2.max.x+b2.min.x)/2),0,c[1]-((b2.max.z+b2.min.z)/2));
        ch.rotation.y=c[2];
        scene.add(ch);
        colliders.push({type:'circle',x:c[0],z:c[1],r:0.34});
      });
      // كرسي مقلوب — التفصيلة الغلط
      const up=W.models.chair.clone(true);
      const bb3=new THREE.Box3().setFromObject(up);
      up.scale.setScalar(0.95/((bb3.max.y-bb3.min.y)||1));
      const b3=new THREE.Box3().setFromObject(up);
      up.position.set(-2.6,0.34,3.2);
      up.rotation.set(Math.PI*0.5,0.6,0.3);
      scene.add(up);
    } else {
      makeChair(-1.35,-7.15,0); makeChair(1.35,-7.15,0);
    }

    /* ---------- الطرابيز ---------- */
    const layout=[[-9.5,-5.2],[-4.8,-5.2],[4.8,-5.2],[9.5,-5.2],
                  [-9.5,-1.0],[-4.8,-1.0],[4.8,-1.0],[9.5,-1.0],
                  [-9.5,2.6],[-4.8,2.6],[4.8,2.6],[9.5,2.6]];
    layout.forEach((p,i)=>{
      const t=makeTable(p[0],p[1],1.05,M.cloth,true);
      t.num=i+1;
      // كراسي
      const n=8;
      for(let k=0;k<n;k++){
        const a=(k/n)*Math.PI*2+0.3;
        makeChair(p[0]+Math.cos(a)*1.85,p[1]+Math.sin(a)*1.85,a+Math.PI);
      }
    });

    /* ---------- بوفيه ---------- */
    box(0.9,1.0,6,M.wood,-12.2,0.5,1.0);
    wallCollider(-12.65,-2.0,-11.75,4.0);
    box(0.95,0.08,6.1,M.cloth,-12.2,1.02,1.0);
    for(let i=0;i<7;i++){
      const p=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.13,0.10,10),M.metal);
      p.position.set(-12.2,1.11,-1.4+i*0.8); scene.add(p);
    }

    /* ---------- نجف ---------- */
    const chPos=[[-7,-1.2],[0,1.2],[7,-1.2],[-6,4.2],[6,4.2]];
    chPos.forEach((p,i)=>{
      if(W.models.chandelier){
        const cl=W.models.chandelier.clone(true);
        const bb=new THREE.Box3().setFromObject(cl);
        const h=bb.max.y-bb.min.y;
        const sc=1.55/(h||1);
        cl.scale.setScalar(sc);
        const bb2=new THREE.Box3().setFromObject(cl);
        cl.position.set(p[0]-((bb2.max.x+bb2.min.x)/2),5.12-bb2.max.y,p[1]-((bb2.max.z+bb2.min.z)/2));
        scene.add(cl);
        chandeliers.push(cl);
        if(i<3){
          const L=new THREE.PointLight(0xffc27a,1.55,17,2);
          L.position.set(p[0],3.6,p[1]); scene.add(L); lights.push(L);
        }
        return;
      }
      const g=new THREE.Group();
      g.position.set(p[0],3.9,p[1]);
      // سلسلة
      const ch=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,1.3,4),M.dark);
      ch.position.y=0.75; g.add(ch);
      // جسم النجفة
      const body=new THREE.Mesh(new THREE.SphereGeometry(0.42,10,8),M.goldLit);
      g.add(body);
      // شمعات
      for(let k=0;k<8;k++){
        const a=k/8*Math.PI*2;
        const arm=new THREE.Mesh(new THREE.CylinderGeometry(0.02,0.02,0.55,4),M.gold);
        arm.position.set(Math.cos(a)*0.38,-0.1,Math.sin(a)*0.38);
        arm.rotation.z=Math.cos(a)*0.7; arm.rotation.x=-Math.sin(a)*0.7;
        g.add(arm);
        const b=new THREE.Mesh(new THREE.SphereGeometry(0.075,6,5),M.bulb);
        b.position.set(Math.cos(a)*0.72,0.18,Math.sin(a)*0.72);
        g.add(b);
      }
      scene.add(g);
      chandeliers.push(g);
      // ضوء حقيقي لأول نجفتين بس (أداء)
      if(i<3){
        const L=new THREE.PointLight(0xffc27a,1.55,17,2);
        L.position.set(p[0],3.6,p[1]); scene.add(L); lights.push(L);
      }
    });

    // بانوهات نور في السقف
    for(let i=0;i<6;i++){
      const px=(i%3-1)*8, pz=(i<3?-4:2);
      const pnl=new THREE.Mesh(new THREE.PlaneGeometry(2.6,0.9),
        new THREE.MeshBasicMaterial({color:0x6b5236}));
      pnl.position.set(px,5.18,pz); pnl.rotation.x=Math.PI/2; scene.add(pnl);
    }

    /* ---------- إعلانات و لافتات ---------- */
    for(let i=0;i<4;i++){
      const p=new THREE.Mesh(new THREE.PlaneGeometry(1.15,1.7),
        new THREE.MeshLambertMaterial({map:TEX.poster(i)}));
      p.position.set(-12.78,2.4,-6+i*3.4); p.rotation.y=Math.PI/2; scene.add(p);
    }
    for(let i=0;i<3;i++){
      const p=new THREE.Mesh(new THREE.PlaneGeometry(1.15,1.7),
        new THREE.MeshLambertMaterial({map:TEX.poster(i+2)}));
      p.position.set(12.78,2.4,-2.5+i*3.2); p.rotation.y=-Math.PI/2; scene.add(p);
    }

    // ساعة الحيطة واقفة على ٣:١٧
    const clockFace=new THREE.Mesh(new THREE.CircleGeometry(0.55,24),
      new THREE.MeshBasicMaterial({map:TEX.clock()}));
    clockFace.position.set(-11.5,3.2,-8.85); scene.add(clockFace);
    const clockRim=new THREE.Mesh(new THREE.TorusGeometry(0.57,0.05,6,24),M.goldLit);
    clockRim.position.set(-11.5,3.2,-8.83); scene.add(clockRim);

    /* ---------- المدخل و الأبواب ---------- */
    // ضلفتين مدخل
    box(1.25,2.6,0.08,M.wood,-0.65,1.3,9.0);
    box(1.25,2.6,0.08,M.wood,0.65,1.3,9.0);
    box(2.9,0.16,0.22,M.gold,0,2.68,8.96);      // عتب
    box(0.16,2.7,0.22,M.gold,-1.42,1.35,8.96);  // قايم شمال
    box(0.16,2.7,0.22,M.gold,1.42,1.35,8.96);   // قايم يمين
    const h1=new THREE.Mesh(new THREE.SphereGeometry(0.055,8,6),M.goldLit);
    h1.position.set(-0.12,1.15,8.93); scene.add(h1);
    const h2=new THREE.Mesh(new THREE.SphereGeometry(0.055,8,6),M.goldLit);
    h2.position.set(0.12,1.15,8.93); scene.add(h2);
    // زجاج في الضلفتين
    [-0.65,0.65].forEach(function(dx){
      const gl=new THREE.Mesh(new THREE.PlaneGeometry(0.75,1.2),M.mirror);
      gl.position.set(dx,1.75,8.94); scene.add(gl);
    });
    exitDoor={x:0,z:9.0};
    // دهليز الخروج
    plane(4,4,matUV(M.marble,4,4),0,0.002,11,-Math.PI/2);
    wall('z',-2,9,13,3.0,M.plaster,0.2,[]);
    wall('z',2,9,13,3.0,M.plaster,0.2,[]);
    wall('x',13,-2,2,3.0,M.plaster,0.2,[]);
    plane(4,4,matUV(M.ceil,4,4),0,3.0,11,Math.PI/2);

    /* ---------- المطبخ ---------- */
    plane(8,15.2,matUV(M.tile,8,15.2),-17,0.002,-1.6,-Math.PI/2);
    plane(8,15.2,matUV(M.ceil,8,15.2),-17,3.4,-1.6,Math.PI/2);
    wall('x',-9.2,-21,-13,3.4,M.plaster,0.2,[[-19,-17]]);      // شمال (للممر)
    wall('x',6,-21,-13,3.4,M.plaster,0.2,[]);                   // جنوب
    wall('z',-21,-9.2,6,3.4,M.plaster,0.2,[]);                  // غرب
    wall('z',-13,-9.2,6,3.4,M.plaster,0.2,[[3.6,5.4]]);         // شرق (للقاعة)
    // أطقم مطبخ
    box(7,0.9,0.7,M.metal,-17,0.45,-8.6);
    wallCollider(-20.5,-8.95,-13.5,-8.25);
    box(0.7,0.9,6,M.metal,-20.4,0.45,-2.0);
    wallCollider(-20.75,-5,-20.05,1);
    // حوض
    box(1.6,0.15,0.8,M.metal,-19.2,0.9,-6.0);
    // صواني و أطباق
    for(let i=0;i<5;i++){
      const p=new THREE.Mesh(new THREE.CylinderGeometry(0.30,0.26,0.05,12),M.white);
      p.position.set(-18.4+i*0.35,0.94,-8.55); scene.add(p);
    }
    // ثلاجة
    box(1.1,2.0,0.9,M.metal,-20.2,1.0,4.2);
    wallCollider(-20.75,3.75,-19.65,4.65);
    // منضدة طويلة على الحيطة الغربية
    box(0.75,0.95,11,M.metal,-20.5,0.47,-1.5);
    wallCollider(-20.9,-7,-20.1,4);
    box(0.8,0.06,11,M.metal,-20.5,0.98,-1.5);
    // أرفف فوقها
    for(let i=0;i<3;i++) box(0.45,0.05,4,M.metal,-20.6,1.5+i*0.45,-3.0);
    // حلة كبيرة و أواني
    const pot=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.38,0.55,12),M.metal);
    pot.position.set(-20.5,1.28,-5.2); scene.add(pot);
    for(let i=0;i<5;i++){
      const pan=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.14,0.09,10),M.metal);
      pan.position.set(-20.5,1.05+i*0.001,-2.0+i*0.6); scene.add(pan);
    }
    // كراتين و خضار
    for(let i=0;i<4;i++){
      const bx=box(0.55,0.4,0.55,M.wood,-14.5-i*0.2,0.2,5.0-i*0.7);
      bx.rotation.y=Math.random();
    }
    // لمبة معلقة
    const kl=new THREE.PointLight(0xcfe0e8,2.2,15,2); kl.position.set(-17,3.0,-2); scene.add(kl); lights.push(kl);
    box(0.08,0.5,0.08,M.dark,-17,3.2,-2);

    /* ---------- الممر الخلفي ---------- */
    plane(40,2.8,matUV(M.plaster,40,2.8),0,0.002,-10.6,-Math.PI/2);
    plane(40,2.8,matUV(M.ceil,40,2.8),0,3.0,-10.6,Math.PI/2);
    wall('x',-12,-21,19,3.0,M.plaster,0.2,[]);
    wall('x',-9.2,19,-21,3.0,M.plaster,0.2,[[-19,-17],[15,17]]);  // حيطة القاعة الشمالية من ضهر
    wall('z',19,-12,-9.2,3.0,M.plaster,0.2,[]);
    wall('z',-21,-12,-9.2,3.0,M.plaster,0.2,[]);
    // مواسير و كراتين
    for(let i=0;i<9;i++){
      box(0.25,2.6,0.25,M.metal,-16+i*4.2,1.3,-11.6);
    }
    for(let i=0;i<6;i++){
      const b=box(0.6,0.55,0.6,M.wood,-10+i*3.3,0.28,-11.0);
      b.rotation.y=Math.random()*2;
    }
    const cl1=new THREE.PointLight(0x9fb8c8,1.7,13,2); cl1.position.set(-10,2.7,-10.6); scene.add(cl1); lights.push(cl1);
    const cl2=new THREE.PointLight(0x9fb8c8,1.7,13,2); cl2.position.set(9,2.7,-10.6); scene.add(cl2); lights.push(cl2);

    /* ---------- غرفة التجهيز ---------- */
    plane(6,7.2,matUV(M.wood,6,7.2),16,0.002,-5.6,-Math.PI/2);
    plane(6,7.2,matUV(M.ceil,6,7.2),16,3.2,-5.6,Math.PI/2);
    wall('x',-9.2,13,19,3.2,M.plaster,0.2,[[15,17]]);
    wall('x',-2,13,19,3.2,M.plaster,0.2,[]);
    wall('z',19,-9.2,-2,3.2,M.plaster,0.2,[]);
    wall('z',13,-9.2,-2,3.2,M.plaster,0.2,[[-6,-4.2]]);
    // مرايا
    for(let i=0;i<3;i++){
      const m=new THREE.Mesh(new THREE.PlaneGeometry(1.2,2.0),M.mirror);
      m.position.set(18.85,1.7,-8.0+i*2.4); m.rotation.y=-Math.PI/2; scene.add(m);
      box(1.3,0.05,0.12,M.gold,18.8,2.75,-8.0+i*2.4);
    }
    // منضدة مكياج
    box(0.8,0.9,5.5,M.wood,18.3,0.45,-5.6);
    wallCollider(17.9,-8.35,18.7,-2.85);
    const pl=new THREE.PointLight(0xffd0b0,2.0,12,2); pl.position.set(16.5,2.8,-5.6); scene.add(pl); lights.push(pl);
    // فستان على منيكان
    const man=new THREE.Group(); man.position.set(14.3,0,-3.2);
    const stand=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,1.5,6),M.dark); stand.position.y=0.75; man.add(stand);
    const dressM=new THREE.Mesh(new THREE.ConeGeometry(0.55,1.5,10,1,true),M.dress); dressM.position.y=1.4; man.add(dressM);
    const headM=new THREE.Mesh(new THREE.SphereGeometry(0.14,8,6),M.white); headM.position.y=2.3; man.add(headM);
    scene.add(man);

    /* ---------- غرفة الصوت (DJ) ---------- */
    plane(6,6,matUV(M.plaster,6,6),16,0.002,5,-Math.PI/2);
    plane(6,6,matUV(M.ceil,6,6),16,3.0,5,Math.PI/2);
    wall('x',8,13,19,3.0,M.plaster,0.2,[]);
    wall('x',2,13,19,3.0,M.plaster,0.2,[]);
    wall('z',19,2,8,3.0,M.plaster,0.2,[]);
    wall('z',13,2,8,3.0,M.plaster,0.2,[[4.2,6.0]]);
    // شباك على القاعة
    box(0.06,0.16,4.2,M.gold,12.95,2.85,5);
    box(0.06,0.16,4.2,M.gold,12.95,1.55,5);
    glassWin={x:12.9,z:5};
    // كونسول
    box(1.0,1.0,3.2,M.dark,17.6,0.5,5);
    wallCollider(17.1,3.4,18.1,6.6);
    // أجهزة
    for(let i=0;i<3;i++){
      const r=box(0.55,0.18,0.5,M.metal,17.5,1.1+i*0.02,4.0+i*0.8);
    }
    const screen=new THREE.Mesh(new THREE.PlaneGeometry(0.9,0.6),
      new THREE.MeshBasicMaterial({color:0x123322}));
    screen.position.set(17.08,1.55,5); screen.rotation.y=-Math.PI/2; scene.add(screen);
    const djLight=new THREE.PointLight(0x66ff99,1.6,10,2); djLight.position.set(16.5,2.4,5); scene.add(djLight); lights.push(djLight);

    /* ---------- إضاءة عامة ---------- */
    const amb=new THREE.AmbientLight(0x2f3a40,0.78); scene.add(amb);
    W.ambient=amb;
    W.hemi=new THREE.HemisphereLight(0x2c3844,0x0a0c0e,0.34); scene.add(W.hemi);

    // إضاءة أركان باردة خافتة
    [[-11.5,-7.5],[11.5,-7.5],[-11.5,7.5],[11.5,7.5]].forEach(function(c){
      const cl=new THREE.PointLight(0x5e8a92,0.7,16,2);
      cl.position.set(c[0],3.4,c[1]); scene.add(cl); lights.push(cl);
    });

    /* ============================================================
       العناصر القابلة للاستخدام
       ============================================================ */
    // صينية المطبخ
    addInteractable({id:'tray',kind:'tray',x:-17.6,z:-8.3,y:1.0,label:'خد صينية',dist:2.2});
    // طبق فاضي (لنهاية اللعبة)
    addInteractable({id:'emptyplate',kind:'emptyplate',x:-19.0,z:-7.6,y:1.0,label:'خد طبق فاضي',dist:2.2});
    // شرايط
    addInteractable({id:'tape1',kind:'tape',x:-19.6,z:4.4,y:1.15,label:'شريط كاسيت',dist:2.2});
    addInteractable({id:'tape2',kind:'tape',x:5.2,z:-7.4,y:1.0,label:'شريط كاسيت',dist:2.6});
    addInteractable({id:'tape3',kind:'tape',x:17.8,z:-3.2,y:1.05,label:'شريط كاسيت',dist:2.2});
    addInteractable({id:'tape4',kind:'tape',x:16.6,z:3.2,y:1.2,label:'شريط كاسيت',dist:2.2,enabled:false});
    // كونسول الـDJ
    addInteractable({id:'dj',kind:'dj',x:17.0,z:5,y:1.2,label:'اقطع الموسيقى',dist:2.6});
    // باب الخروج
    addInteractable({id:'exit',kind:'exit',x:0,z:8.8,y:1.3,label:'اطلع برّه',dist:2.6,enabled:false});
    // العروسة (تقديم الطبق)
    addInteractable({id:'bride',kind:'bride',x:0,z:-7.6,y:1.3,label:'حط الطبق الفاضي',dist:2.8,enabled:false});

    // مجسمات الشرايط
    [[-19.6,4.4,1.15],[5.2,-7.4,1.0],[17.8,-3.2,1.05],[16.6,3.2,1.2]].forEach((p,i)=>{
      const t=new THREE.Mesh(new THREE.BoxGeometry(0.22,0.14,0.09),
        new THREE.MeshLambertMaterial({map:tTape,emissive:0x111008}));
      t.position.set(p[0],p[1],p[2]); t.rotation.y=i*0.7; t.userData.tape=i+1; scene.add(t);
      W['tapeMesh'+(i+1)]=t;
    });

    buildChairs();
    buildSettings();

    W.colliders=colliders; W.tables=tables; W.chairs=chairs; W.interactables=interactables;
    W.bride=bride; W.lights=lights; W.chandeliers=chandeliers; W.exitDoor=exitDoor;
    W.M=M;
    return W;
  };

  const settings=[];
  function buildSettings(){
    const gl=settings.filter(function(s){return s.t==='glass';});
    const pl=settings.filter(function(s){return s.t==='plate';});
    const mtx=new THREE.Matrix4();
    if(gl.length){
      const im=new THREE.InstancedMesh(new THREE.CylinderGeometry(0.045,0.035,0.13,8),M.white,gl.length);
      gl.forEach(function(s,i){ mtx.identity(); mtx.setPosition(s.x,0.86,s.z); im.setMatrixAt(i,mtx); });
      im.instanceMatrix.needsUpdate=true; scene.add(im);
    }
    if(pl.length){
      const im=new THREE.InstancedMesh(new THREE.CylinderGeometry(0.13,0.11,0.012,10),M.white,pl.length);
      pl.forEach(function(s,i){ mtx.identity(); mtx.setPosition(s.x,0.80,s.z); im.setMatrixAt(i,mtx); });
      im.instanceMatrix.needsUpdate=true; scene.add(im);
    }
  }

  function addInteractable(o){ if(o.enabled===undefined) o.enabled=true; interactables.push(o); return o; }

  /* ---------- طرابيزة ---------- */
  /* ---------- شخص واقف (يستخدمه الفصل التاني: الضيف اللي بيمشي وراك) ---------- */
  function personMesh(color){
    const g=new THREE.Group();
    const bodyM=new THREE.MeshLambertMaterial({color:color,emissive:0x0b0b0b});
    const skinM=new THREE.MeshLambertMaterial({color:0x9a7460,emissive:0x090706});
    const legG=new THREE.BoxGeometry(0.12,0.78,0.14);
    for(let s=-1;s<=1;s+=2){
      const l=new THREE.Mesh(legG,bodyM); l.position.set(s*0.09,0.39,0); g.add(l);
    }
    const torso=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.62,0.24),bodyM);
    torso.position.set(0,1.09,0); g.add(torso);
    const sh=new THREE.Mesh(new THREE.BoxGeometry(0.46,0.10,0.26),bodyM);
    sh.position.set(0,1.36,0); g.add(sh);
    const armG=new THREE.BoxGeometry(0.09,0.60,0.10);
    for(let s=-1;s<=1;s+=2){
      const a=new THREE.Mesh(armG,bodyM); a.position.set(s*0.26,1.06,0); g.add(a);
    }
    const head=new THREE.Mesh(new THREE.SphereGeometry(0.115,8,7),skinM);
    head.position.set(0,1.53,0); g.add(head);
    return g;
  }
  // شخص واحد متحرك (بيتحرك من game.js عن طريق position/rotation)
  W.makePerson=function(color){
    const p=personMesh(color===undefined?0x232a33:color);
    scene.add(p); return p;
  };
  // ضيوف واقفين: list = [[x,z,ry,color], ...]
  W.buildStanding=function(list){
    const out=[];
    list.forEach(function(it){
      const p=personMesh(it[3]);
      p.position.set(it[0],0,it[1]);
      p.rotation.y=it[2]||0;
      scene.add(p); out.push(p);
    });
    return out;
  };

  function makeTable(x,z,r,mat,withNumber){
    const top=new THREE.Mesh(new THREE.CylinderGeometry(r,r*0.96,0.09,16),M.cloth);
    top.position.set(x,0.75,z); scene.add(top);
    const cloth=new THREE.Mesh(new THREE.CylinderGeometry(r*1.02,r*1.15,0.5,16,1,true),M.cloth);
    cloth.position.set(x,0.52,z); scene.add(cloth);
    const leg=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.10,0.72,8),M.dark);
    leg.position.set(x,0.36,z); scene.add(leg);
    // أدوات المائدة (تتجمع و تترسم مرة واحدة)
    for(let i=0;i<5;i++){
      const a=i/5*Math.PI*2;
      settings.push({t:'glass',x:x+Math.cos(a)*(r*0.55),z:z+Math.sin(a)*(r*0.55)});
      settings.push({t:'plate',x:x+Math.cos(a+0.4)*(r*0.72),z:z+Math.sin(a+0.4)*(r*0.72)});
    }
    // شمعدان في النص
    const stick=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.06,0.20,8),M.goldLit);
    stick.position.set(x,0.86,z); scene.add(stick);
    const flame=new THREE.Mesh(new THREE.SphereGeometry(0.035,6,5),
      new THREE.MeshBasicMaterial({color:0xffcf8a}));
    flame.position.set(x,0.99,z); scene.add(flame);
    // كورة ورد
    const fl=new THREE.Mesh(new THREE.SphereGeometry(0.13,7,6),
      new THREE.MeshLambertMaterial({color:0xd9b7c4}));
    fl.position.set(x+0.30,0.86,z-0.24); scene.add(fl);
    const t={x,z,r,served:false,top:top};
    tables.push(t);
    colliders.push({type:'circle',x,z,r:r*0.92});
    return t;
  }

  /* ---------- كراسي (InstancedMesh — أداء) ---------- */
  const chairList=[];
  function makeChair(x,z,ry){
    chairList.push({x:x,z:z,ry:ry});
    colliders.push({type:'circle',x:x,z:z,r:0.34});
    return null;
  }
  function buildChairs(){
    const n=chairList.length;
    const parts=[
      {g:new THREE.CylinderGeometry(0.235,0.315,0.50,10),y:0.25,z:0,m:M.cloth},   // غطا بيرخم على الأرض
      {g:new THREE.BoxGeometry(0.46,0.09,0.46),y:0.50,z:0,m:M.cloth},              // القعدة
      {g:new THREE.BoxGeometry(0.42,0.56,0.10),y:0.80,z:-0.20,m:M.cloth},          // الضهر
            {g:new THREE.BoxGeometry(0.47,0.07,0.49),y:0.53,z:0,m:M.sash},               // شريط أحمر
      {g:new THREE.BoxGeometry(0.10,0.16,0.03),y:0.74,z:-0.26,m:M.sash}            // عقدة الشريط
    ];
    const mtx=new THREE.Matrix4();
    parts.forEach(function(pt){
      const im=new THREE.InstancedMesh(pt.g,pt.m,n);
      chairList.forEach(function(c,i){
        mtx.makeRotationY(c.ry);
        if(pt.rot){ mtx.multiply(new THREE.Matrix4().makeRotationX(pt.rot)); }
        mtx.setPosition(c.x,pt.y,c.z+ (pt.z?Math.cos(c.ry)*pt.z:0));
        im.setMatrixAt(i,mtx);
      });
      im.instanceMatrix.needsUpdate=true;
      scene.add(im);
    });
    chairs.length=0;
    chairList.forEach(function(c){ chairs.push({position:{x:c.x,y:0,z:c.z},rotation:{y:c.ry}}); });
  }

  /* ---------- العروسة ---------- */
  // تنّورة بكسر (folds) عشان تبان قماش
  function pleatedSkirt(rTop,rBot,h,folds){
    const g=new THREE.CylinderGeometry(rTop,rBot,h,64,1,true);
    const pos=g.attributes.position;
    for(let i=0;i<pos.count;i++){
      const x=pos.getX(i), z=pos.getZ(i);
      const a=Math.atan2(z,x), r=Math.hypot(x,z);
      const k=1+0.075*Math.cos(folds*a);
      pos.setX(i,x*k); pos.setZ(i,z*k);
    }
    pos.needsUpdate=true; g.computeVertexNormals();
    return g;
  }

  function makeBride(x,z){
    const g=new THREE.Group();
    g.position.set(x,0.45,z);
    g.rotation.y=Math.PI;               // ضهرها للقاعة
    const IVORY=0xd8d2c6;
    const dressM=new THREE.MeshLambertMaterial({color:IVORY,emissive:0x0b0b0a,side:THREE.DoubleSide});
    const dressM2=new THREE.MeshLambertMaterial({color:0xc0bab0,emissive:0x090909,side:THREE.DoubleSide});
    const skinM=new THREE.MeshLambertMaterial({color:0x9a7a62,emissive:0x0a0806});
    const veilM=new THREE.MeshLambertMaterial({color:0xe6e0d4,transparent:true,opacity:0.34,
      side:THREE.DoubleSide,depthWrite:false});

    // ١. التنّورة: من الوسط (٠.٩٥) للأرض، قطر ٠.٩ عند الأرض
    const skirt=new THREE.Mesh(pleatedSkirt(0.15,0.45,0.95,8),dressM);
    skirt.position.y=0.475; g.add(skirt);
    // طبقة تانية أقصر للعمق
    const skirt2=new THREE.Mesh(pleatedSkirt(0.17,0.34,0.55,8),dressM2);
    skirt2.position.y=0.72; g.add(skirt2);
    // ذيل
    const train=new THREE.Mesh(new THREE.PlaneGeometry(1.35,1.7,4,4),
      new THREE.MeshLambertMaterial({color:IVORY,side:THREE.DoubleSide,emissive:0x060505}));
    train.rotation.x=-Math.PI/2; train.position.set(0,0.015,-0.95); g.add(train);

    // ٢. الجسم من الوسط للكتف: رفيع
    const torso=new THREE.Mesh(new THREE.CylinderGeometry(0.135,0.155,0.45,18),dressM);
    torso.position.y=1.175; g.add(torso);
    // كتفين
    [-1,1].forEach(function(sd){
      const sh=new THREE.Mesh(new THREE.SphereGeometry(0.085,10,8),dressM);
      sh.position.set(sd*0.175,1.385,0); sh.scale.set(1.25,0.85,1); g.add(sh);
    });
    // حزام الوسط
    const belt=new THREE.Mesh(new THREE.TorusGeometry(0.152,0.016,6,20),M.goldLit);
    belt.position.y=0.97; belt.rotation.x=Math.PI/2; g.add(belt);

    // ٣. دراع شمال نازل على الجنب
    const armL=new THREE.Mesh(new THREE.CylinderGeometry(0.036,0.03,0.46,8),dressM);
    armL.position.set(-0.205,1.15,0.01); armL.rotation.z=0.10; g.add(armL);
    const handL=new THREE.Mesh(new THREE.SphereGeometry(0.04,8,6),skinM);
    handL.position.set(-0.225,0.93,0.01); g.add(handL);

    // ٤. دراع اليمين (بيمد الطبق)
    const armPivot=new THREE.Group(); armPivot.position.set(0.19,1.38,0); g.add(armPivot);
    const armR=new THREE.Mesh(new THREE.CylinderGeometry(0.036,0.03,0.46,8),dressM);
    armR.position.y=-0.23; armPivot.add(armR);
    const hand=new THREE.Mesh(new THREE.SphereGeometry(0.042,8,6),skinM);
    hand.position.y=-0.47; armPivot.add(hand);
    const plate=new THREE.Mesh(new THREE.CylinderGeometry(0.21,0.17,0.02,14),M.white);
    plate.position.y=-0.50; armPivot.add(plate);

    // ٥. رقبة و راس صغيرة
    const neck=new THREE.Mesh(new THREE.CylinderGeometry(0.042,0.048,0.09,10),skinM);
    neck.position.y=1.445; g.add(neck);
    const head=new THREE.Mesh(new THREE.SphereGeometry(0.11,16,12),skinM);
    head.position.y=1.55; head.scale.set(0.95,1.1,1); g.add(head);
    const hair=new THREE.Mesh(new THREE.SphereGeometry(0.115,12,10),
      new THREE.MeshLambertMaterial({color:0x18110d}));
    hair.position.set(0,1.575,-0.02); hair.scale.set(1,1.02,1.02); g.add(hair);

    // ٦. الطرحة: من فوق الراس على الضهر لحد الوسط
    const veilTop=new THREE.Mesh(new THREE.ConeGeometry(0.145,0.30,16,1,true),veilM);
    veilTop.position.set(0,1.60,0); g.add(veilTop);
    // ٥ شرائح قماش رأسية، بتوسع لتحت
    for(let i=0;i<7;i++){
      const w=0.075+i*0.006;
      const strip=new THREE.Mesh(new THREE.PlaneGeometry(w,0.84),veilM);
      const ang=(i-3)*0.15;
      strip.position.set(Math.sin(ang)*0.19,1.18,-0.15-Math.abs(i-3)*0.008);
      strip.rotation.y=ang; strip.rotation.x=0.05;
      g.add(strip);
    }

    // ٧. تاج و بوكيه
    const crown=new THREE.Mesh(new THREE.TorusGeometry(0.085,0.012,5,14),M.goldLit);
    crown.position.y=1.655; crown.rotation.x=Math.PI/2; g.add(crown);
    const bouq=new THREE.Mesh(new THREE.SphereGeometry(0.085,8,6),
      new THREE.MeshLambertMaterial({color:0xcf98aa}));
    bouq.position.set(-0.23,1.02,0.10); g.add(bouq);

    scene.add(g);
    colliders.push({type:'circle',x:x,z:z,r:0.5});

    const b={group:g,armPivot:armPivot,plate:plate,offering:false,t:0,target:0,
      pos:new THREE.Vector3(x,0.45,z),
      setOffering:function(v){ this.target=v?1:0; },
      update:function(dt){
        this.t += (this.target-this.t)*Math.min(1,dt*4);
        armPivot.rotation.x = -this.t*1.55;
        armPivot.rotation.z = -this.t*0.25;
        g.rotation.y = Math.PI + this.t*0.85;
        g.position.y = 0.45 + Math.sin(performance.now()*0.0012)*0.006;
      }};
    return b;
  }

  /* ---------- الضيوف (كراسي مشغولة) ---------- */
  W.buildGuests = function(list){
    // list: [{x,z,ry,color}]
    const n=list.length;
    // جسم قاعد: صندوق مايل + كتفين + دراعات على الطرابيزة + راس
    const torsoGeo=new THREE.BoxGeometry(0.40,0.52,0.26);
    const headGeo=new THREE.SphereGeometry(0.115,8,7);
    const armGeo=new THREE.BoxGeometry(0.09,0.09,0.44);
    const bodyMat=new THREE.MeshLambertMaterial({color:0xffffff});
    const headMat=new THREE.MeshLambertMaterial({color:0x9a7460});
    const armMat=new THREE.MeshLambertMaterial({color:0xffffff});
    const bodies=new THREE.InstancedMesh(torsoGeo,bodyMat,n);
    const heads=new THREE.InstancedMesh(headGeo,headMat,n);
    const arms=new THREE.InstancedMesh(armGeo,armMat,n*2);
    const mtx=new THREE.Matrix4(), col=new THREE.Color();
    const palette=[0x2b2b33,0x4a2a2a,0x2a3a44,0x5a4a2a,0x3a2a44,0x6a5a4a,0x8a2a2a,0x2a4a3a,0x6b2f4a,0x1f2a33];
    list.forEach(function(p,i){
      const sc=0.88+((i*37)%23)/100;            // طول مختلف لكل ضيف
      const lean=0.10+((i*13)%7)/100;
      const m=new THREE.Matrix4().makeRotationY(p.ry);
      m.multiply(new THREE.Matrix4().makeRotationX(-lean));
      m.multiply(new THREE.Matrix4().makeScale(sc,sc,sc));
      m.setPosition(p.x,1.02*sc,p.z);
      bodies.setMatrixAt(i,m);
      bodies.setColorAt(i,col.setHex(palette[i%palette.length]));
      const m2=new THREE.Matrix4().makeRotationY(p.ry);
      m2.multiply(new THREE.Matrix4().makeScale(sc,sc,sc));
      m2.setPosition(p.x,1.30*sc,p.z);
      heads.setMatrixAt(i,m2);
      // دراعين على الطرابيزة
      for(let k=0;k<2;k++){
        const side=k===0?-1:1;
        const am=new THREE.Matrix4().makeRotationY(p.ry);
        am.multiply(new THREE.Matrix4().makeRotationY(side*0.42));
        am.multiply(new THREE.Matrix4().makeRotationX(-1.05));
        am.setPosition(p.x+Math.cos(p.ry)*0.30*side*-1,0.98*sc,p.z-Math.sin(p.ry)*0.30*side*-1);
        arms.setMatrixAt(i*2+k,am);
        arms.setColorAt(i*2+k,col.setHex(palette[i%palette.length]));
      }
    });
    bodies.instanceMatrix.needsUpdate=true; heads.instanceMatrix.needsUpdate=true;
    arms.instanceMatrix.needsUpdate=true;
    if(bodies.instanceColor) bodies.instanceColor.needsUpdate=true;
    if(arms.instanceColor) arms.instanceColor.needsUpdate=true;
    scene.add(bodies); scene.add(heads); scene.add(arms);
    guestsMesh={bodies,heads,arms,list};
    return guestsMesh;
  };

  /* ---------- لف الضيوف ناحية اللاعب ---------- */
  W.turnGuests=function(px,pz){
    if(!guestsMesh) return;
    const mtx=new THREE.Matrix4();
    guestsMesh.list.forEach(function(p,i){
      const ry=Math.atan2(px-p.x,pz-p.z);
      const sc=0.88+((i*37)%23)/100;
      const m=new THREE.Matrix4().makeRotationY(ry);
      m.multiply(new THREE.Matrix4().makeRotationX(-0.14));
      m.multiply(new THREE.Matrix4().makeScale(sc,sc,sc));
      m.setPosition(p.x,1.02*sc,p.z);
      guestsMesh.bodies.setMatrixAt(i,m);
      const m2=new THREE.Matrix4().makeRotationY(ry);
      m2.multiply(new THREE.Matrix4().makeScale(sc,sc,sc));
      m2.setPosition(p.x,1.30*sc,p.z);
      guestsMesh.heads.setMatrixAt(i,m2);
    });
    guestsMesh.bodies.instanceMatrix.needsUpdate=true;
    guestsMesh.heads.instanceMatrix.needsUpdate=true;
    if(guestsMesh.arms) guestsMesh.arms.instanceMatrix.needsUpdate=true;
  };

  /* ---------- تحديث ---------- */
  W.update=function(dt){
    if(bride) bride.update(dt);
  };

  W.setLightLevel=function(v){    // 1 = عادي، 0 = ضلمة
    lights.forEach((L,i)=>{ if(L.userData.base===undefined) L.userData.base=L.intensity;
      L.intensity=L.userData.base*v; });
    if(W.ambient) W.ambient.intensity=0.78*v+0.05;
    if(W.hemi) W.hemi.intensity=0.34*v;
  };

  W.flicker=function(on){
    chandeliers.forEach(c=>{ c.visible=on; });
    lights.forEach(L=>{ L.visible=on; });
  };

  return W;
})();


/* ===== game.js ===== */

/* ============================================================
   game.js — قلب اللعبة: اللاعب، الفصول، العروسة، النهايات
   ============================================================ */
(function(){
  const $=function(id){return document.getElementById(id);};
  const clamp=(v,a,b)=>v<a?a:(v>b?b:v);

  /* ---------- الحالة ---------- */
  const LOG=[];
  function ev2(n,x){ LOG.push([+(performance.now()/1000).toFixed(1),n,x||'']); if(LOG.length>60)LOG.shift(); }
  const S={
    phase:'loading',        // loading | title | name | play | pause | death | ending
    chapter:1,
    step:'',                // خطوة داخل الفصل
    name:'',
    served:0, serveTarget:3,
    tapes:{1:false,2:false,3:false,4:false},
    hasTray:false, hasPlate:false,
    refusals:0, light:1, mood:0,
    musicCut:false, plateGiven:false,
    started:false, tPlay:0, deaths:0
  };

  /* ---------- المحرك ---------- */
  let renderer,scene,camera,clock;
  let world;
  let W=window.World;
  let quality='mid';
  const RES={low:0.55,mid:0.75,high:1.0};

  /* ---------- اللاعب ---------- */
  const P={
    pos:new THREE.Vector3(0,0,7.4),
    yaw:0, pitch:0,
    vel:new THREE.Vector3(),
    radius:0.32, eye:1.62, speed:3.0, run:5.0,
    bob:0, running:false, footT:0, onStage:false
  };

  /* ---------- إدخال ---------- */
  const keys={};
  let locked=false, touchMode=false;
  const touch={x:0,y:0,look:{x:0,y:0},run:false};

  /* ---------- مؤقتات ---------- */
  let offerTimer=0, whisperTimer=8, clockT=0, flickerT=0;
  let offerActive=false, offerCooldown=0;
  let chaseOn=false, chaseBride=null, follower=null, followerOn=false;
  let lookBackCheck=false, lookBackArmed=false;
  let pendingTimeouts=[];

  /* ============================================================
     التهيئة
     ============================================================ */
  function init(){
    // الجودة المحفوظة
    try{
      const st=JSON.parse(localStorage.getItem('amal_settings')||'{}');
      if(st.quality) quality=st.quality;
      if(st.sens) $('set-sens').value=st.sens;
      if(st.vol!==undefined) $('set-vol').value=st.vol;
    }catch(e){}
    $('set-quality').value=quality;
    $('set-sens-v').textContent=$('set-sens').value;
    $('set-vol-v').textContent=$('set-vol').value;

    const canvas=$('view');
    renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:false,powerPreference:'high-performance'});
    renderer.setPixelRatio(1);
    resize();
    window.addEventListener('resize',resize);

    scene=new THREE.Scene();
    scene.background=new THREE.Color(0x070503);
    scene.fog=new THREE.FogExp2(0x0a0705,0.028);

    camera=new THREE.PerspectiveCamera(72,window.innerWidth/window.innerHeight,0.08,70);

    clock=new THREE.Clock();

    // ضوء الجيب (يشتغل في الفصل التالت)
    flashlight=new THREE.PointLight(0xffe0b0,0,9,2);
    scene.add(flashlight);

    // الشاشة الأولية
    setTimeout(function(){
      $('screen-loading').classList.add('hidden');
      $('screen-title').classList.remove('hidden');
      $('fade').style.opacity='0';
      S.phase='title';
    },600);

    bindUI();
    makeGrain();
    requestAnimationFrame(loop);
  }
  let flashlight=null;

  function resize(){
    const s=RES[quality]||0.75;
    const w=Math.floor(window.innerWidth*s), h=Math.floor(window.innerHeight*s);
    renderer.setSize(w,h,false);
    const c=renderer.domElement;
    c.style.width='100%'; c.style.height='100%';
    if(camera){ camera.aspect=window.innerWidth/window.innerHeight; camera.updateProjectionMatrix(); }
  }

  function makeGrain(){
    const c=document.createElement('canvas'); c.width=128;c.height=128;
    const x=c.getContext('2d'); const d=x.createImageData(128,128);
    for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=26;}
    x.putImageData(d,0,0);
    $('grain').style.background='url('+c.toDataURL()+')';
  }

  /* ============================================================
     الواجهة
     ============================================================ */
  function bindUI(){
    $('btn-start').onclick=function(){ startGame(); };
    $('btn-name-ok').onclick=confirmName;
    $('name-input').addEventListener('keydown',function(e){ if(e.key==='Enter') confirmName(); });
    $('btn-retry').onclick=function(){ respawn(); };
    $('btn-ending-back').onclick=function(){ location.reload(); };
    $('btn-resume').onclick=function(){ closePause(); };
    $('btn-settings').onclick=function(){ $('screen-pause').classList.add('hidden'); $('screen-menu').classList.remove('hidden'); menuFrom='pause'; };
    $('btn-back-menu').onclick=function(){
      saveSettings();
      $('screen-menu').classList.add('hidden');
      if(menuFrom==='pause') $('screen-pause').classList.remove('hidden');
    };
    $('btn-quit').onclick=function(){ location.reload(); };
    $('btn-restart').onclick=function(){ localStorage.removeItem('amal_save'); location.reload(); };
    $('set-quality').onchange=function(){ quality=this.value; resize(); saveSettings(); };
    $('set-sens').oninput=function(){ $('set-sens-v').textContent=this.value; saveSettings(); };
    $('set-vol').oninput=function(){ $('set-vol-v').textContent=this.value; A.setVolume(this.value/10); saveSettings(); };
    $('set-tsens').oninput=function(){ $('set-tsens-v').textContent=this.value; };

    // الإدخال
    document.addEventListener('keydown',function(e){
      keys[e.code]=true;
      if(e.code==='Escape'){
        if(S.phase==='play'){ openPause(); }
        else if(S.phase==='pause'){ closePause(); }
      }
      if(S.phase==='play'){
        if(e.code==='KeyE') tryInteract();
        if(e.code==='KeyQ') tryRefuse();
        if(e.code==='ShiftLeft'||e.code==='ShiftRight') P.running=true;
      }
      if(e.code==='Space'&&S.phase==='play') e.preventDefault();
    });
    document.addEventListener('keyup',function(e){
      keys[e.code]=false;
      if(e.code==='ShiftLeft'||e.code==='ShiftRight') P.running=false;
    });

    const cv=$('view');
    cv.addEventListener('click',function(){
      if(S.phase==='play'&&!touchMode) cv.requestPointerLock();
    });
    document.addEventListener('pointerlockchange',function(){
      locked=(document.pointerLockElement===cv);
      if(!locked&&S.phase==='play'&&!touchMode) openPause();
    });
    document.addEventListener('mousemove',function(e){
      if(!locked||S.phase!=='play') return;
      const sens=(parseInt($('set-sens').value,10)/10)*0.0026;
      P.yaw-=e.movementX*sens;
      P.pitch=clamp(P.pitch-e.movementY*sens,-1.35,1.35);
    });

    // لمس
    if('ontouchstart' in window){
      touchMode=true;
      $('touch-ui').classList.remove('hidden');
      setupTouch();
    }

    A.onSubtitle(function(id,line){ showSubtitle(line); });
  }
  let menuFrom='pause';

  function saveSettings(){
    localStorage.setItem('amal_settings',JSON.stringify({
      quality:quality, sens:$('set-sens').value, vol:$('set-vol').value
    }));
  }

  function setupTouch(){
    const stick=$('stick'), knob=$('stick-knob');
    let sid=null, sx=0, sy=0;
    stick.addEventListener('touchstart',function(e){
      const t=e.changedTouches[0]; sid=t.identifier; sx=t.clientX; sy=t.clientY; e.preventDefault();
    },{passive:false});
    stick.addEventListener('touchmove',function(e){
      for(const t of e.changedTouches){ if(t.identifier===sid){
        const dx=clamp((t.clientX-sx)/52,-1,1), dy=clamp((t.clientY-sy)/52,-1,1);
        touch.x=dx; touch.y=dy;
        knob.style.transform='translate('+dx*32+'px,'+dy*32+'px)';
      }}
      e.preventDefault();
    },{passive:false});
    stick.addEventListener('touchend',function(){ touch.x=0;touch.y=0;knob.style.transform=''; },{passive:false});
    // النظر
    let lid=null,lx=0,ly=0;
    $('view').addEventListener('touchstart',function(e){
      const t=e.changedTouches[0]; lid=t.identifier; lx=t.clientX; ly=t.clientY;
    },{passive:true});
    $('view').addEventListener('touchmove',function(e){
      for(const t of e.changedTouches){ if(t.identifier===lid){
        const s=(parseInt($('set-tsens').value,10)/10)*0.0045;
        P.yaw-=(t.clientX-lx)*s; P.pitch=clamp(P.pitch-(t.clientY-ly)*s,-1.35,1.35);
        lx=t.clientX; ly=t.clientY;
      }}
    },{passive:true});
    $('btn-e').addEventListener('touchstart',function(e){ e.preventDefault(); tryInteract(); },{passive:false});
    $('btn-q').addEventListener('touchstart',function(e){ e.preventDefault(); tryRefuse(); },{passive:false});
    $('btn-run').addEventListener('touchstart',function(e){ e.preventDefault(); touch.run=true; },{passive:false});
    $('btn-run').addEventListener('touchend',function(e){ e.preventDefault(); touch.run=false; },{passive:false});
  }

  /* ============================================================
     بدء اللعبة
     ============================================================ */
  function startGame(){
    A.init(); A.resume();
    A.setVolume(parseInt($('set-vol').value,10)/10);
    $('screen-title').classList.add('hidden');
    S.phase='name';
    $('screen-name').classList.remove('hidden');
    $('name-input').focus();
  }

  function confirmName(){
    let n=($('name-input').value||'').trim();
    if(!n) n='محمود';
    S.name=n;
    $('screen-name').classList.add('hidden');
    $('screen-loading').classList.remove('hidden');
    $('load-note').textContent='بنجهّز القاعة…';
    const go=function(){
      World.preload(function(){
        buildWorld();
        $('screen-loading').classList.add('hidden');
        beginChapter(1,true);
      });
    };
    if(document.fonts&&document.fonts.ready) document.fonts.ready.then(go); else go();
  }

  function buildWorld(){
    if(world) return;
    world=W.build(scene,quality);
    // الضيوف
    const chairs=world.chairs;
    const guests=[];
    for(let i=2;i<chairs.length;i+=4){
      const c=chairs[i];
      guests.push({x:c.position.x,z:c.position.z,ry:c.rotation.y});
    }
    W.buildGuests(guests);
    if(W.buildStanding) W.buildStanding([[-2.2,-0.6,0.9,0x232a33],[1.6,1.4,-0.6,0x33262a],[3.4,-2.4,2.4,0x2a2a22]]);
  }

  /* ============================================================
     الفصول
     ============================================================ */
  function beginChapter(n,fresh){
    S.chapter=n;
    S.phase='play';
    $('hud').classList.remove('hidden');
    if(!$('objective-text').textContent) setObjective('خد صينية من المطبخ');
    if(fresh) fadeIn(1.2);

    if(n===1){
      S.step='tray';
      chapterCard('الفصل الأول','الشيفت',function(){
        setObjective('خد صينية من المطبخ');
        A.say('mgr_welcome',function(){
          setTimeout(function(){
            A.say('mgr_name_q',function(){
              setTimeout(function(){ A.say('mgr_task1'); },400);
            });
          },400);
        });
        setTimeout(function(){ showSubtitle({who:'',text:'WASD حركة · الماوس نظر · Shift جري · E استخدم · Q اعتذر · Esc وقفة'},6000); },16000);
      });
      A.music.start();
      A.loop('amb_hall',0.30,3);
      A.loop('amb_hall2',0.14,4);
    }

    if(n===2){
      S.step='tapes';
      if(!follower&&world&&world.makePerson){
        follower=world.makePerson(0x1e2228);
        follower.position.set(-3.0,0,1.0);
        followerOn=true;
      }
      chapterCard('الفصل الثاني','الضيوف',function(){
        A.say('mgr_ch2');
        setTimeout(function(){ setObjective('دوّر على الشرايط (٠/٣)'); },3200);
        setTimeout(function(){ showSubtitle({who:'',text:'واحد في المطبخ، واحد على الكوشة، واحد في غرفة التجهيز.'},5000); },9000);
      });
      A.music.start();
      A.setLight(0.92);
    }

    if(n===3){
      S.step='dj';
      chapterCard('الفصل الثالث','الفرح',function(){
        A.say('mgr_ch3');
        setTimeout(function(){ A.say('pa_2'); },3400);
        setTimeout(function(){ setObjective('روح غرفة الصوت و اقطع الموسيقى'); },7000);
        startChase();
      });
      world.interactables.forEach(function(it){ if(it.kind==='tape'&&it.id==='tape4') it.enabled=true; });
      A.loop('amb_hall',0.10,4);
      A.setLight(0.45);
      A.music.setMood(0.55);
      if(world && world.turnGuests) world.turnGuests(P.pos.x,P.pos.z);
    }
    A.sfx('door_slam',{vol:0.35});
    saveGame();
  }

  function chapterCard(num,title,cb){
    S.phase='card';
    $('ch-num').textContent=num;
    $('ch-title').textContent=title;
    $('screen-chapter').classList.remove('hidden');
    $('screen-chapter').style.background='#000';
    A.sfx('horror_hit',{vol:0.25});
    setTimeout(function(){
      $('screen-chapter').classList.add('hidden');
      S.phase='play';
      if(cb) cb();
    },3400);
  }

  function setObjective(t){ $('objective-text').textContent=t; }

  function fadeIn(sec){
    const f=$('fade'); f.style.transition='opacity '+sec+'s';
    f.style.opacity='1';
    setTimeout(function(){ f.style.opacity='0'; },80);
  }
  function fadeOut(sec,cb){
    const f=$('fade'); f.style.transition='opacity '+sec+'s';
    f.style.opacity='1';
    setTimeout(cb,(sec*1000)+120);
  }

  /* ============================================================
     التفاعل
     ============================================================ */
  let currentTarget=null, lastPrompt='';

  function scanInteract(){
    const fwd=new THREE.Vector3(0,0,-1).applyAxisAngle(new THREE.Vector3(0,1,0),P.yaw);
    let best=null,bestD=99;

    // عناصر ثابتة
    for(const it of world.interactables){
      if(!it.enabled) continue;
      const dx=it.x-P.pos.x, dz=it.z-P.pos.z;
      const d=Math.sqrt(dx*dx+dz*dz);
      if(d>it.dist) continue;
      const dot=(dx*fwd.x+dz*fwd.z)/(d||1);
      if(dot<0.15) continue;
      if(d<bestD){ bestD=d; best=it; }
    }
    // طرابيز للتوزيع
    if(S.hasTray){
      for(const t of world.tables){
        if(t.served||t.head) continue;
        const dx=t.x-P.pos.x, dz=t.z-P.pos.z, d=Math.sqrt(dx*dx+dz*dz);
        if(d>2.6) continue;
        const dot=(dx*fwd.x+dz*fwd.z)/(d||1);
        if(dot<0.15) continue;
        if(d<bestD){ bestD=d; best={id:'table',kind:'table',table:t,x:t.x,z:t.z,label:'وزّع الكبايات'}; }
      }
    }
    currentTarget=best;
    return best;
  }

  function tryInteract(){
    if(S.phase!=='play') return;
    // لو العروسة بتمد الطبق، E = خد
    if(offerActive){ takePlate(); return; }
    const t=currentTarget;
    if(!t) return;
    if(t.kind==='tray'){
      S.hasTray=true; t.enabled=false;
      A.sfx('plate_stack',{vol:0.5});
      if(S.chapter===1) A.say('mgr_name_ok');
      setObjective('وزّع ٣ طرابيز ('+S.served+'/3)');
      showSubtitle({who:'',text:'شلت الصينية. لف على الطرابيز.'},2600);
    }
    else if(t.kind==='table'){
      t.table.served=true; S.served++;
      A.sfx('glass_clink',{vol:0.55});
      A.sfx('plate_place',{vol:0.3,delay:0.2});
      if(S.served>=S.serveTarget&&S.step==='tray'){
        S.step='toKitchen';
        A.say('mgr_serve');
        setObjective('رجّع الصينية للمطبخ');
      } else {
        setObjective('وزّع ٣ طرابيز ('+S.served+'/3)');
      }
    }
    else if(t.kind==='tape'){ playTape(t); }
    else if(t.kind==='dj'){ cutMusic(); }
    else if(t.kind==='emptyplate'){
      S.hasPlate=true; t.enabled=false;
      world.interactables.forEach(function(it){ if(it.kind==='bride') it.enabled=true; });
      A.sfx('plate_place',{vol:0.6});
      setObjective('حط الطبق الفاضي قدام العروسة');
      showSubtitle({who:'',text:'معاك طبق فاضي. حُطّه قدامها و اطلع.'},3000);
    }
    else if(t.kind==='bride'){ givePlate(); }
    else if(t.kind==='exit'){ tryExit(); }
  }

  function tryRefuse(){
    if(S.phase!=='play') return;
    if(!offerActive) return;
    refusePlate();
  }

  /* ---------- الشرايط ---------- */
  function playTape(t){
    const n=parseInt(t.id.replace('tape',''),10);
    if(S.tapes[n]) return;
    if(S.chapter<2){ showSubtitle({who:'',text:'الشريط ده مش بتاعي. مش دلوقتي.'},2200); return; }
    S.tapes[n]=true;
    t.enabled=false;
    if(world['tapeMesh'+n]) world['tapeMesh'+n].visible=false;
    A.sfx('radio_noise',{vol:0.5});
    A.say('tape'+n,function(){
      if(n<4&&S.chapter===2){
        const c2=Object.keys(S.tapes).filter(function(k){return S.tapes[k]&&k!=='4';}).length;
        if(c2>=3){
          setTimeout(function(){
            fadeOut(1.4,function(){
              respawnPoint={x:0,z:7.0,yaw:0};
              P.pos.set(0,0,7.0); P.yaw=0;
              beginChapter(3,true);
              fadeIn(1.6);
            });
          },1200);
        }
      }
    });
    const count=Object.keys(S.tapes).filter(k=>S.tapes[k]&&k!=='4').length;
    $('tapes-counter').textContent=(S.chapter>=2?'شرايط: '+count+'/3':'');
    if(n===4){
      setTimeout(function(){
        showSubtitle({who:'',text:'الكاسيت وقف. لازم تقطع الموسيقى.'},3000);
      },6000);
    }
  }

  /* ---------- العروسة بتمد الطبق ---------- */
  function startOffer(){
    ev2('offer');
    if(offerActive||offerCooldown>0) return;
    offerActive=true;
    world.bride.setOffering(true);
    const lvl=Math.min(S.refusals,3);
    A.say(['bride_offer1','bride_offer2','bride_offer3','bride_final'][lvl]);
    setPrompt('<span class="k">E</span> خد الطبق <span class="k">Q</span> اعتذر',true);
    A.sfx('heartbeat',{vol:0.35});
  }
  function takePlate(){
    ev2('take');
    offerActive=false;
    world.bride.setOffering(false);
    A.say('bride_take');
    die('خدت الطبق.','قعدت مكانك، و الحفلة كمّلت من غيرك.',4200);
  }
  function refusePlate(){
    ev2('refuse');
    offerActive=false;
    world.bride.setOffering(false);
    S.refusals++;
    offerCooldown=38;
    A.sfx('horror_hit',{vol:0.3});
    A.sfx('plate_place',{vol:0.25,delay:0.35});
    S.mood=Math.min(1,S.mood+0.28);
    S.light=Math.max(0.35,S.light-0.12);
    A.music.setMood(S.mood);
    A.setLight(S.light);
    if(S.refusals===1) A.say('mgr_warn');
    clearPrompt();
  }

  let lastObjective='';
  function currentObjectiveText(){ return lastObjective; }

  /* ---------- قطع الموسيقى ---------- */
  function cutMusic(){
    ev2('cut');
    if(S.chapter<3||S.musicCut) return;
    S.musicCut=true;
    A.music.stop(2.5);
    A.sfx('horror_hit',{vol:0.6});
    A.sfx('heartbeat',{vol:0.5});
    chaseOn=false;
    if(world.bride){
      // العروسة ترجع مكانها
      world.bride.group.position.set(0,0.45,-7.55);
      world.bride.group.rotation.y=Math.PI;
      world.bride.setOffering(false);
    }
    A.setLight(0.22);
    if(flashlight) flashlight.intensity=1.4;
    world.interactables.forEach(function(it){
      if(it.kind==='emptyplate') it.enabled=!S.hasPlate;
    });
    S.step='plate';
    setObjective('خد طبق فاضي من المطبخ');
    A.say('mgr_final');
    setTimeout(function(){ A.say('pa_3'); },9000);
    saveGame();
  }

  /* ---------- تسليم الطبق ---------- */
  function givePlate(){
    if(!S.hasPlate||S.plateGiven) return;
    S.plateGiven=true; S.hasPlate=false;
    A.sfx('plate_place',{vol:0.7});
    A.say('bride_accept');
    setTimeout(function(){ A.say('bride_end'); },2200);
    S.step='escape';
    setObjective('اطلع من الباب. و متبصّش ورا.');
    world.interactables.forEach(function(it){ if(it.kind==='exit') it.enabled=true; });
    A.sfx('door_creak',{vol:0.6});
    // الأبواب تتفتح
    lookBackCheck=true; lookBackArmed=false;
    if(flashlight) flashlight.intensity=1.0;
    A.setLight(0.3);
  }

  function tryExit(){
    if(!S.plateGiven){
      showSubtitle({who:'',text:'الباب مقفول. الحفلة لسه مكملتش.'},2400);
      A.sfx('door_shut',{vol:0.5});
      return;
    }
    ending('good');
  }

  /* ============================================================
     المطاردة
     ============================================================ */
  function startChase(){
    if(S.musicCut) return;
    chaseOn=true;
    if(flashlight) flashlight.intensity=1.15;
    chaseBride=world.bride;
    // العروسة تقف
    chaseBride.group.position.set(0,0.45,-7.0);
  }

  function updateChase(dt){
    if(!chaseOn||!chaseBride) return;
    const b=chaseBride.group.position;
    const dx=P.pos.x-b.x, dz=P.pos.z-b.z;
    const d=Math.sqrt(dx*dx+dz*dz);
    // بتبص عليها؟ تقف
    const fwd=new THREE.Vector3(0,0,-1).applyAxisAngle(new THREE.Vector3(0,1,0),P.yaw);
    const dot=(dx*fwd.x+dz*fwd.z)/(d||1);
    const looking=dot>0.55&&d<14&&d>4.5;
    if(!looking||d>16){
      const sp=(d>12?2.2:1.65)*dt;
      b.x+=dx/(d||1)*sp;
      b.z+=dz/(d||1)*sp;
      b.y=0.45;
      chaseBride.group.rotation.y=Math.atan2(dx,dz);
    }
    if(d<1.15){
      die('لمستك.','العروسة لقيت اللي بتدور عليه.',3000);
    }
  }

  /* ============================================================
     الموت و الرجوع
     ============================================================ */
  let respawnPoint={x:0,z:7.0,yaw:0};

  function die(title,sub,delay){
    ev2('die',title);
    if(S.phase!=='play') return;
    S.phase='death'; S.deaths++;
    document.exitPointerLock&&document.exitPointerLock();
    A.music.stop(1.2);
    A.sfx('door_slam',{vol:0.6});
    setTimeout(function(){
      $('death-title').textContent=title;
      $('death-sub').textContent=sub;
      $('screen-death').classList.remove('hidden');
    },delay||1200);
  }

  function respawn(){
    $('screen-death').classList.add('hidden');
    // رجوع لنقطة آمنة حسب الفصل
    if(S.chapter===1){ P.pos.set(0,0,7.0); P.yaw=0; }
    else if(S.chapter===2){ P.pos.set(0,0,7.0); P.yaw=0; }
    else {
      if(S.musicCut){ P.pos.set(10,0,5.5); P.yaw=-Math.PI*0.5; }
      else { P.pos.set(0,0,7.0); P.yaw=0; }
    }
    S.phase='play';
    offerActive=false; offerCooldown=12;
    if(world.bride){ world.bride.setOffering(false); }
    if(S.chapter===3&&!S.musicCut){ startChase(); }
    A.setLight(S.light);
    fadeIn(1.0);
    A.music.start();
    A.music.setMood(S.mood);
    if(!touchMode) $('view').requestPointerLock();
  }

  /* ============================================================
     النهايات
     ============================================================ */
  function ending(kind){
    S.phase='ending';
    document.exitPointerLock&&document.exitPointerLock();
    $('hud').classList.add('hidden');
    A.music.stop(2);
    A.stopVoice();
    const mins=Math.floor(S.tPlay/60), secs=Math.floor(S.tPlay%60);
    $('ending-stats').innerHTML=
      'الوقت: '+mins+':'+(secs<10?'0':'')+secs+
      ' · الاعتذارات: '+S.refusals+
      ' · الشرايط: '+Object.keys(S.tapes).filter(k=>S.tapes[k]).length+'/4'+
      ' · المرات اللي قعدت فيها: '+S.deaths;
    if(kind==='good'){
      $('ending-kind').textContent='النهاية الأولى';
      $('ending-title').textContent='برّه';
      $('ending-text').textContent='خرجت من الباب و انت مش بتبص ورا. الهوا برّه بارد و حقيقي. وراك، جوه، الأغنية رجعت من الأول.';
      A.say('end_good');
      A.sfx('door_creak',{vol:0.7});
    } else if(kind==='look'){
      $('ending-kind').textContent='النهاية التانية';
      $('ending-title').textContent='بصّيت ورا';
      $('ending-text').textContent='لفّيت راسك. القاعة كانت لسه هناك، و كل الكراسي بقت مليانة. العروسة كانت واقفة وراك بالظبط.';
      A.say('end_bad_look');
      A.sfx('horror_hit',{vol:0.8});
    } else {
      $('ending-kind').textContent='النهاية التالتة';
      $('ending-title').textContent='قعدت مكانك';
      $('ending-text').textContent='خدت الطبق. بقيت ضيف. و بعد شوية، حد جديد هيقف مكانك و يسمع نفس السؤال.';
      A.say('end_bad_take');
    }
    setTimeout(function(){ $('screen-ending').classList.remove('hidden'); },2600);
    localStorage.removeItem('amal_save');
  }

  /* ============================================================
     الحفظ
     ============================================================ */
  function saveGame(){
    try{ localStorage.setItem('amal_save',JSON.stringify({chapter:S.chapter,name:S.name,tapes:S.tapes,refusals:S.refusals})); }catch(e){}
  }

  /* ============================================================
     الأوامر
     ============================================================ */
  function openPause(){
    if(S.phase!=='play') return;
    S.phase='pause';
    document.exitPointerLock&&document.exitPointerLock();
    $('screen-pause').classList.remove('hidden');
  }
  function closePause(){
    $('screen-pause').classList.add('hidden');
    S.phase='play';
    if(!touchMode) $('view').requestPointerLock();
  }

  /* ============================================================
     الترجمة و الرسائل
     ============================================================ */
  let subTimer=null;
  function showSubtitle(line,ms){
    const el=$('subtitle');
    $('sub-who').textContent=line.who?line.who:'';
    let txt=line.text;
    if(S.name) txt=txt.replace(/\{name\}/g,S.name);
    $('sub-text').textContent=txt;
    el.classList.remove('hidden');
    if(subTimer) clearTimeout(subTimer);
    subTimer=setTimeout(function(){ el.classList.add('hidden'); },ms||Math.max(2600,txt.length*110));
  }
  function setPrompt(html,danger){
    const p=$('prompt');
    p.innerHTML=html;
    p.classList.toggle('danger',!!danger);
    p.classList.remove('hidden');
  }
  function clearPrompt(){ $('prompt').classList.add('hidden'); }

  /* ============================================================
     الحركة و التصادم
     ============================================================ */
  function floorHeightAt(x,z){
    // الكوشة
    if(x>-6.5&&x<6.5&&z<-6.0&&z>-9.0) return 0.45;
    return 0;
  }

  function collide(nx,nz){
    const r=P.radius;
    for(const c of world.colliders){
      if(c.type==='box'){
        const cx=clamp(nx,c.min.x,c.max.x), cz=clamp(nz,c.min.z,c.max.z);
        const dx=nx-cx, dz=nz-cz;
        const d2=dx*dx+dz*dz;
        if(d2<r*r){
          const d=Math.sqrt(d2)||0.0001;
          if(d2<0.000001){
            // جوه الصندوق — اطلع لأقرب حرف
            const left=Math.abs(nx-c.min.x), right=Math.abs(c.max.x-nx),
                  up=Math.abs(nz-c.min.z), down=Math.abs(c.max.z-nz);
            const m=Math.min(left,right,up,down);
            if(m===left) nx=c.min.x-r; else if(m===right) nx=c.max.x+r;
            else if(m===up) nz=c.min.z-r; else nz=c.max.z+r;
          } else {
            nx=cx+dx/d*r; nz=cz+dz/d*r;
          }
        }
      } else {
        const dx=nx-c.x, dz=nz-c.z;
        const rr=c.r+r;
        const d2=dx*dx+dz*dz;
        if(d2<rr*rr){
          const d=Math.sqrt(d2)||0.0001;
          nx=c.x+dx/d*rr; nz=c.z+dz/d*rr;
        }
      }
    }
    return [nx,nz];
  }

  function updatePlayer(dt){
    let fx=0,fz=0;
    if(keys['KeyW']||keys['ArrowUp']) fz-=1;
    if(keys['KeyS']||keys['ArrowDown']) fz+=1;
    if(keys['KeyA']||keys['ArrowLeft']) fx-=1;
    if(keys['KeyD']||keys['ArrowRight']) fx+=1;
    if(touchMode){ fx+=touch.x; fz+=touch.y; }
    const len=Math.hypot(fx,fz);
    if(len>1){ fx/=len; fz/=len; }

    const running=(P.running||touch.run)&&len>0;
    const sp=running?P.run:P.speed;
    const sin=Math.sin(P.yaw), cos=Math.cos(P.yaw);
    // اتجاه للأمام في نظام three: -z
    const wx=(fz*sin + fx*cos)*sp;
    const wz=(fz*cos - fx*sin)*sp;

    let nx=P.pos.x+wx*dt, nz=P.pos.z+wz*dt;
    const res=collide(nx,nz);
    P.pos.x=res[0]; P.pos.z=res[1];

    // ارتفاع
    const fh=floorHeightAt(P.pos.x,P.pos.z);
    P.pos.y+= (fh-P.pos.y)*Math.min(1,dt*12);

    // هزة المشي
    const moving=len>0;
    if(moving){
      P.bob+=dt*(running?13:9);
      P.footT-=dt;
      if(P.footT<=0){
        P.footT=running?0.28:0.42;
        A.sfx('footsteps_heels',{vol:running?0.22:0.13,rate:0.9+Math.random()*0.15});
      }
    } else { P.bob+=dt*1.5; P.footT=0; }

    const bobY=Math.sin(P.bob)*(running?0.055:0.032);
    camera.position.set(P.pos.x,P.pos.y+P.eye+bobY,P.pos.z);
    camera.rotation.order='YXZ';
    camera.rotation.y=P.yaw;
    camera.rotation.x=P.pitch;
    if(flashlight) flashlight.position.set(P.pos.x,P.pos.y+1.5,P.pos.z);
  }

  /* ============================================================
     الحلقة الرئيسية
     ============================================================ */
  function loop(){
    requestAnimationFrame(loop);
    const dt=Math.min(0.05,clock.getDelta());

    if(S.phase==='play'&&world){
      S.tPlay+=dt;
      updatePlayer(dt);
      world.update(dt);
      const t=scanInteract();
      if(t&&!offerActive){
        $('crosshair').classList.add('hot');
        const html='<span class="k">E</span> '+(t.label||'استخدم');
        if(html!==lastPrompt){ lastPrompt=html; setPrompt(html,false); }
      } else if(!offerActive){
        lastPrompt='';
        $('crosshair').classList.remove('hot');
        clearPrompt();
      }
      // عرض الطبق
      offerCooldown=Math.max(0,offerCooldown-dt);
      if(offerActive){
        const bdx=world.bride.group.position.x-P.pos.x, bdz=world.bride.group.position.z-P.pos.z;
        if(Math.hypot(bdx,bdz)>6.2){
          offerActive=false; world.bride.setOffering(false); clearPrompt(); offerCooldown=10;
        }
      }
      if(!offerActive){
        const dx=world.bride.group.position.x-P.pos.x, dz=world.bride.group.position.z-P.pos.z;
        const d=Math.hypot(dx,dz);
        if(d<3.9&&offerCooldown<=0) startOffer();
      }
      // همس الضيوف
      whisperTimer-=dt;
      if(whisperTimer<=0&&!A.isSpeaking()){
        whisperTimer=8+Math.random()*6;
        A.sfx('whispers',{vol:0.30,rate:0.9+Math.random()*0.2});
        const lines=['g1','g2','g3','g4','g5'];
        showSubtitle({who:'ضيف',text:window.DIALOG[lines[Math.floor(Math.random()*5)]].text},2600);
      }
      // التابع في الفصل ٢
      if(followerOn&&follower&&S.chapter===2){
        const dx=P.pos.x-follower.position.x, dz=P.pos.z-follower.position.z;
        const d=Math.hypot(dx,dz);
        const fwd=new THREE.Vector3(0,0,-1).applyAxisAngle(new THREE.Vector3(0,1,0),P.yaw);
        const dot=(dx*fwd.x+dz*fwd.z)/(d||1);
        const watched=(dot>0.45&&d<13);
        if(!watched&&d>3.2){
          const sp=Math.min(1.15,0.55+0.5*Math.min(1,(20-d)/20))*dt;
          follower.position.x+=dx/d*sp; follower.position.z+=dz/d*sp;
          follower.position.y=Math.abs(Math.sin(performance.now()*0.006))*0.02;
          follower.rotation.y=Math.atan2(dx,dz);
        }
      }
      // رجوع الصينية للمطبخ = الفصل التاني
      if(S.chapter===1&&S.step==='toKitchen'&&P.pos.x<-13.4&&P.pos.z<5.6&&P.pos.z>-9){
        S.step='ch2';
        fadeOut(1.2,function(){
          P.pos.set(0,0,7.0); P.yaw=0;
          beginChapter(2,true);
          fadeIn(1.6);
        });
      }
      // مطاردة
      updateChase(dt);
      // الرجوع بالبصر
      if(lookBackCheck){
        const b=world.bride.group.position;
        const dx=b.x-P.pos.x, dz=b.z-P.pos.z, d=Math.hypot(dx,dz);
        const fwd=new THREE.Vector3(0,0,-1).applyAxisAngle(new THREE.Vector3(0,1,0),P.yaw);
        const dot=(dx*fwd.x+dz*fwd.z)/(d||1);
        if(dot<0.05) lookBackArmed=true;
        if(lookBackArmed&&dot>0.62&&d<24){ lookBackCheck=false; ending('look'); }
      }
      // هدف المتجر
      lastObjective=$('objective-text').textContent;
      // إضاءة وميض نادرة
      flickerT-=dt;
      if(flickerT<=0&&S.chapter<3){
        flickerT=20+Math.random()*25;
        if(Math.random()<0.6) doFlicker();
      }
    }
    if(renderer&&scene&&camera) renderer.render(scene,camera);
  }

  function doFlicker(){
    let n=0;
    const iv=setInterval(function(){
      if(world) world.flicker(n%2===0);
      n++;
      A.sfx('horror_hit',{vol:0.10});
      if(n>5){ clearInterval(iv); if(world) world.flicker(true); }
    },90);
  }

  /* ---------- أدوات مساعدة ---------- */
  A.setLight=function(v){
    S.light=v;
    if(world) world.setLightLevel(v);
    const vig=$('vignette');
    vig.style.opacity=String(1-(v*0.45));
  };

  /* ---------- ابدأ ---------- */
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init);
  else init();

  window.GAME={S:S,P:P,log:LOG,setPose:function(x,z,yaw,pitch){
    P.pos.set(x,0,z); if(yaw!==undefined)P.yaw=yaw; if(pitch!==undefined)P.pitch=pitch;
  },tp:function(x,z){P.pos.set(x,0,z);}, light:function(v){A.setLight(v);}};
})();
